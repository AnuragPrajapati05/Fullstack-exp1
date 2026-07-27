/**
 * hooks/useDrafts.js
 * Central custom hook for all Draft Management operations.
 *
 * Handles:
 *  - CRUD via mockApi
 *  - 20-second auto-save
 *  - localStorage persistence via storageService
 *  - Memoized selectors (filtered, sorted, searched, statistics)
 *  - Loading/error states
 *
 * Experiment 1.1.2 – Draft Management System
 */
import {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from 'react';
import { mockApi } from '../services/mockApi.js';
import { storageService } from '../services/storage.js';

// ── Constants ─────────────────────────────────────────────────
const AUTO_SAVE_INTERVAL_MS = 20_000; // 20 seconds

// ── Helper: build draft title from text ──────────────────────
function buildTitle(text) {
  const trimmed = (text || '').trim();
  return trimmed.slice(0, 40) || 'Untitled Draft';
}

// ── Main hook ─────────────────────────────────────────────────
export function useDrafts({ text, platforms, media, stats }) {
  // ── Draft list state ────────────────────────────────────────
  const [drafts, setDrafts]               = useState(() => storageService.getDrafts());
  const [activeDraftId, setActiveDraftId] = useState(() => storageService.getActiveDraftId());
  const [loadingOp, setLoadingOp]         = useState(null); // 'saving' | 'deleting' | 'loading' | 'listing' | null
  const [error, setError]                 = useState(null);
  const [lastAutoSaveTime, setLastAutoSaveTime] = useState(null);

  // ── Search / filter / sort state ───────────────────────────
  const [searchQuery, setSearchQuery]     = useState('');
  const [filterPlatform, setFilterPlatform] = useState('all');
  const [sortOrder, setSortOrder]         = useState('newest');

  // ── Draft panel visibility (mobile) ─────────────────────────
  const [isPanelOpen, setIsPanelOpen]     = useState(true);

  // ── Auto-save refs ──────────────────────────────────────────
  const autoSaveTimerRef = useRef(null);
  const prevSnapshotRef  = useRef({ text: '', platforms: [], media: null });
  const activeDraftIdRef = useRef(activeDraftId);

  // Keep ref in sync
  useEffect(() => {
    activeDraftIdRef.current = activeDraftId;
    storageService.setActiveDraftId(activeDraftId);
  }, [activeDraftId]);

  // Sync drafts from storage on external changes (other tabs)
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === 'smc_drafts_v2') {
        setDrafts(storageService.getDrafts());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // ── Helper: check if post has meaningful content ─────────────
  const hasContent = useCallback(() => {
    return text?.trim().length > 0 || platforms?.length > 0;
  }, [text, platforms]);

  // ── Helper: detect changes since last snapshot ───────────────
  const hasChanges = useCallback(() => {
    const prev = prevSnapshotRef.current;
    return (
      prev.text !== text ||
      JSON.stringify(prev.platforms) !== JSON.stringify(platforms)
    );
  }, [text, platforms]);

  // ── Auto-save every 20 seconds ───────────────────────────────
  useEffect(() => {
    clearInterval(autoSaveTimerRef.current);

    autoSaveTimerRef.current = setInterval(async () => {
      if (!hasContent() || !hasChanges()) return;

      try {
        const draftData = {
          title: buildTitle(text),
          text,
          platforms,
          mediaName: media?.file?.name || null,
          mediaUrl: media?.url || null,
          charCount: text?.length || 0,
          hashtags: (text?.match(/#\w+/g) || []),
          mentions: (text?.match(/@\w+/g) || []),
          wordCount: stats?.words || 0,
          status: 'auto-saved',
        };

        const result = await mockApi.autoSaveDraft(activeDraftIdRef.current, draftData);
        if (result.success) {
          setDrafts(storageService.getDrafts());
          setActiveDraftId(result.draft.id);
          setLastAutoSaveTime(new Date());
          // Update snapshot
          prevSnapshotRef.current = { text, platforms, media };
        }
      } catch (err) {
        console.error('Auto-save failed:', err);
      }
    }, AUTO_SAVE_INTERVAL_MS);

    return () => clearInterval(autoSaveTimerRef.current);
  }, [text, platforms, media, stats, hasContent, hasChanges]);

  // ── CRUD: Save Draft ─────────────────────────────────────────
  const saveDraft = useCallback(async () => {
    setLoadingOp('saving');
    setError(null);

    const draftData = {
      title: buildTitle(text),
      text,
      platforms,
      mediaName: media?.file?.name || null,
      mediaUrl: media?.url || null,
      charCount: text?.length || 0,
      hashtags: (text?.match(/#\w+/g) || []),
      mentions: (text?.match(/@\w+/g) || []),
      wordCount: stats?.words || 0,
      status: 'draft',
    };

    try {
      let result;

      if (activeDraftId) {
        // Update existing draft
        result = await mockApi.updateDraft(activeDraftId, { ...draftData, status: 'edited' });
      } else {
        // Create new draft
        result = await mockApi.saveDraft(draftData);
      }

      setDrafts(storageService.getDrafts());
      setActiveDraftId(result.draft.id);
      prevSnapshotRef.current = { text, platforms, media };
      return { success: true, draft: result.draft, isUpdate: !!activeDraftId };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoadingOp(null);
    }
  }, [text, platforms, media, stats, activeDraftId]);

  // ── CRUD: Load Draft ─────────────────────────────────────────
  const loadDraft = useCallback(async (id) => {
    setLoadingOp('loading');
    setError(null);
    try {
      const result = await mockApi.loadDraft(id);
      setActiveDraftId(result.draft.id);
      prevSnapshotRef.current = {
        text: result.draft.text || '',
        platforms: result.draft.platforms || [],
        media: null,
      };
      return { success: true, draft: result.draft };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoadingOp(null);
    }
  }, []);

  // ── CRUD: Delete Draft ───────────────────────────────────────
  const deleteDraft = useCallback(async (id) => {
    setLoadingOp('deleting');
    setError(null);
    try {
      await mockApi.deleteDraft(id);
      setDrafts(storageService.getDrafts());

      if (activeDraftId === id) {
        setActiveDraftId(null);
        prevSnapshotRef.current = { text: '', platforms: [], media: null };
      }
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoadingOp(null);
    }
  }, [activeDraftId]);

  // ── CRUD: Duplicate Draft ────────────────────────────────────
  const duplicateDraft = useCallback(async (id) => {
    setLoadingOp('saving');
    setError(null);
    try {
      const result = await mockApi.duplicateDraft(id);
      setDrafts(storageService.getDrafts());
      return { success: true, draft: result.draft };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoadingOp(null);
    }
  }, []);

  // ── CRUD: Rename Draft ───────────────────────────────────────
  const renameDraft = useCallback(async (id, newTitle) => {
    setLoadingOp('saving');
    setError(null);
    try {
      await mockApi.updateDraft(id, { title: newTitle });
      setDrafts(storageService.getDrafts());
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoadingOp(null);
    }
  }, []);

  // ── CRUD: Clear All Drafts ───────────────────────────────────
  const clearAllDrafts = useCallback(async () => {
    setLoadingOp('deleting');
    setError(null);
    try {
      await mockApi.clearAllDrafts();
      setDrafts([]);
      setActiveDraftId(null);
      prevSnapshotRef.current = { text: '', platforms: [], media: null };
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoadingOp(null);
    }
  }, []);

  // ── Mark Published ───────────────────────────────────────────
  const markPublished = useCallback(async (id) => {
    try {
      await mockApi.markPublished(id);
      setDrafts(storageService.getDrafts());
    } catch (err) {
      console.error('markPublished failed:', err);
    }
  }, []);

  // ── Reset active draft (when composer is cleared) ────────────
  const clearActiveDraft = useCallback(() => {
    setActiveDraftId(null);
    prevSnapshotRef.current = { text: '', platforms: [], media: null };
  }, []);

  // ── Memoized: today's date string ───────────────────────────
  const todayStr = useMemo(() => {
    const d = new Date();
    return d.toISOString().slice(0, 10);
  }, []);

  // ── Memoized: draft statistics ───────────────────────────────
  const draftStats = useMemo(() => {
    const total      = drafts.length;
    const today      = drafts.filter((d) => d.createdAt?.slice(0, 10) === todayStr).length;
    const autoSaved  = drafts.filter((d) => d.status === 'auto-saved').length;
    const published  = drafts.filter((d) => d.status === 'published').length;
    const storageKB  = storageService.getStorageUsedKB();
    return { total, today, autoSaved, published, storageKB };
  }, [drafts, todayStr]);

  // ── Memoized: platform counts ────────────────────────────────
  const platformCounts = useMemo(() => {
    const counts = {};
    drafts.forEach((d) => {
      (d.platforms || []).forEach((p) => {
        counts[p] = (counts[p] || 0) + 1;
      });
    });
    return counts;
  }, [drafts]);

  // ── Memoized: filtered by platform ──────────────────────────
  const filteredByPlatform = useMemo(() => {
    if (filterPlatform === 'all') return drafts;
    return drafts.filter((d) => (d.platforms || []).includes(filterPlatform));
  }, [drafts, filterPlatform]);

  // ── Memoized: filtered by search ────────────────────────────
  const searchedDrafts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return filteredByPlatform;
    return filteredByPlatform.filter((d) => {
      const titleMatch    = d.title?.toLowerCase().includes(q);
      const textMatch     = d.text?.toLowerCase().includes(q);
      const platformMatch = (d.platforms || []).some((p) => p.toLowerCase().includes(q));
      return titleMatch || textMatch || platformMatch;
    });
  }, [filteredByPlatform, searchQuery]);

  // ── Memoized: sorted drafts ──────────────────────────────────
  const sortedDrafts = useMemo(() => {
    const list = [...searchedDrafts];
    switch (sortOrder) {
      case 'oldest':
        return list.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      case 'alpha':
        return list.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
      case 'recent-edit':
        return list.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
      case 'newest':
      default:
        return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
  }, [searchedDrafts, sortOrder]);

  return {
    // Data
    drafts,
    sortedDrafts,
    draftStats,
    platformCounts,
    activeDraftId,
    lastAutoSaveTime,

    // Loading / error
    loadingOp,
    error,
    isSaving:   loadingOp === 'saving',
    isDeleting: loadingOp === 'deleting',
    isLoading:  loadingOp === 'loading',

    // Search / filter / sort
    searchQuery, setSearchQuery,
    filterPlatform, setFilterPlatform,
    sortOrder, setSortOrder,

    // Panel
    isPanelOpen, setIsPanelOpen,

    // CRUD operations
    saveDraft,
    loadDraft,
    deleteDraft,
    duplicateDraft,
    renameDraft,
    clearAllDrafts,
    markPublished,
    clearActiveDraft,
  };
}
