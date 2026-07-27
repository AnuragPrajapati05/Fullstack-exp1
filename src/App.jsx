/**
 * App.jsx
 * Root component — orchestrates state and composes all sub-components.
 * ─────────────────────────────────────────────────────────────────────
 * Experiment 1.1.1 Features (preserved):
 *  • Dark mode toggle (persisted to localStorage)
 *  • Auto-save draft to localStorage (debounced 1 s)
 *  • Restore draft on refresh
 *  • Publish action with toast notification
 *  • Clear / reset all state
 *
 * Experiment 1.1.2 Features (new):
 *  • Full Draft Management System via DraftPanel
 *  • Save Draft / Update Draft button
 *  • 20-second auto-save (via useDrafts hook)
 *  • Load draft → restores composer state
 *  • DraftContext for global access
 *  • 3-column responsive layout
 */
import { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';

// ── Existing components (1.1.1) ───────────────────────────────
import PostComposer          from './components/PostComposer';
import PlatformSelector, { getEffectiveLimit } from './components/PlatformSelector';
import CharacterCounter      from './components/CharacterCounter';
import ValidationMessage     from './components/ValidationMessage';
import MediaUpload           from './components/MediaUpload';
import Preview               from './components/Preview';
import PostStatistics, { computeStats } from './components/PostStatistics';
import { useToast, ToastContainer } from './components/Toast';

// ── Draft Management (1.1.2) ──────────────────────────────────
import { DraftProvider }     from './context/DraftContext.jsx';
import { useDrafts }         from './hooks/useDrafts.js';
import DraftPanel            from './components/draft/DraftPanel.jsx';
import LoadingSpinner        from './components/LoadingSpinner.jsx';
import './components/draft/DraftPanel.css';

// ── Local storage keys (1.1.1 compat) ────────────────────────
const LS_THEME     = 'smc_theme';

export default function App() {
  // ── Core composer state ──────────────────────────────────────
  const [text, setText]                     = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [media, setMedia]                   = useState(null);
  const [isDark, setIsDark]                 = useState(false);

  const { toasts, addToast, removeToast }   = useToast();

  // ── Derived stats (passed to useDrafts for autosave metadata) ──
  const stats = computeStats(text);

  // ── Draft management hook ────────────────────────────────────
  const draftHook = useDrafts({
    text,
    platforms: selectedPlatforms,
    media,
    stats,
  });

  const {
    saveDraft,
    loadDraft,
    markPublished,
    clearActiveDraft,
    activeDraftId,
    isSaving,
    isPanelOpen,
    setIsPanelOpen,
  } = draftHook;

  // ── Restore theme on mount ───────────────────────────────────
  useEffect(() => {
    const savedTheme = localStorage.getItem(LS_THEME);
    if (savedTheme === 'dark') {
      setIsDark(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  // ── Dark mode: apply data-theme attribute ────────────────────
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    localStorage.setItem(LS_THEME, isDark ? 'dark' : 'light');
  }, [isDark]);

  // ── Derived values ───────────────────────────────────────────
  const limit    = getEffectiveLimit(selectedPlatforms);
  const count    = text.length;
  const isOver   = limit ? count > limit : false;

  const hashtagWarning = (() => {
    if (selectedPlatforms.includes('twitter')   && stats.hashtags > 10)  return true;
    if (selectedPlatforms.includes('instagram') && stats.hashtags > 30)  return true;
    return false;
  })();

  const isValid =
    selectedPlatforms.length > 0 &&
    count > 0 &&
    !isOver &&
    !hashtagWarning;

  // ── Handler: Save Draft ──────────────────────────────────────
  const handleSaveDraft = useCallback(async () => {
    if (!text.trim() && selectedPlatforms.length === 0) {
      addToast('Nothing to save — write something first!', 'warning');
      return;
    }

    const result = await saveDraft();

    if (result.success) {
      const msg = result.isUpdate
        ? '✏️ Draft Updated Successfully!'
        : '💾 Draft Saved Successfully!';
      addToast(msg, 'success');
    } else {
      addToast(`❌ Save failed: ${result.error}`, 'error');
    }
  }, [text, selectedPlatforms, saveDraft, addToast]);

  // ── Handler: Load Draft ──────────────────────────────────────
  const handleLoadDraft = useCallback(async (draft) => {
    const result = await loadDraft(draft.id);

    if (result.success) {
      const d = result.draft;
      setText(d.text || '');
      setSelectedPlatforms(d.platforms || []);
      // Note: media blob URLs can't be restored across sessions,
      // but mediaName is displayed as a hint.
      setMedia(null);
      addToast(`📂 Draft loaded: "${d.title}"`, 'info');

      // Scroll to composer on mobile
      if (window.innerWidth < 1100) {
        document.querySelector('.card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      addToast(`❌ Failed to load draft: ${result.error}`, 'error');
    }
  }, [loadDraft, addToast]);

  // ── Handler: Clear ───────────────────────────────────────────
  const handleClear = useCallback(() => {
    setText('');
    setSelectedPlatforms([]);
    setMedia(null);
    clearActiveDraft();
    addToast('Post cleared.', 'info');
  }, [clearActiveDraft, addToast]);

  // ── Handler: Publish ─────────────────────────────────────────
  const handlePublish = useCallback(async () => {
    if (!isValid) return;
    addToast('🎉 Post Published Successfully!', 'success');

    // If there's an active draft, mark it as published
    if (activeDraftId) {
      await markPublished(activeDraftId);
    }

    setTimeout(() => {
      setText('');
      setSelectedPlatforms([]);
      setMedia(null);
      clearActiveDraft();
    }, 1500);
  }, [isValid, activeDraftId, markPublished, clearActiveDraft, addToast]);

  const handleMediaUpload = useCallback((m) => {
    setMedia(m);
    addToast(`Image "${m.file.name}" attached.`, 'info');
  }, [addToast]);

  const handleMediaRemove = useCallback(() => {
    if (media?.url) URL.revokeObjectURL(media.url);
    setMedia(null);
    addToast('Image removed.', 'warning');
  }, [media, addToast]);

  // ── Render ───────────────────────────────────────────────────
  return (
    <DraftProvider value={draftHook}>
      <div className="app">
        {/* ═══════ HEADER ═══════════════════════════════════════ */}
        <header className="header">
          <div className="header-controls">
            <button
              className="theme-btn"
              onClick={() => setIsDark((v) => !v)}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title="Toggle dark mode"
            >
              {isDark ? '☀️' : '🌙'}
            </button>
          </div>

          <div className="header-inner">
            <h1 className="header-title">📱 Social Media Post Composer</h1>
            <p className="header-subtitle">
              Create one post and publish everywhere. — Exp 1.1.2: Draft Management
            </p>
          </div>
        </header>

        {/* ═══════ MAIN CONTENT ══════════════════════════════════ */}
        <main className="main-content">
          <div className="layout-grid-3col">

            {/* ─── LEFT COLUMN (Composer) ──────────────────── */}
            <div className="col-composer" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

              {/* ── Composer Card ── */}
              <section className="card" aria-label="Post composer">
                <h2 className="card-title">
                  <span className="icon">✏️</span> Compose Your Post
                </h2>

                <PostComposer
                  text={text}
                  onChange={setText}
                  isDraft={!!activeDraftId}
                />
              </section>

              {/* ── Platform Selection Card ── */}
              <section className="card" aria-label="Platform selection">
                <h2 className="card-title">
                  <span className="icon">🌐</span> Select Platforms
                </h2>
                <p className="section-label">
                  {selectedPlatforms.length === 0
                    ? 'Choose one or more platforms to publish to'
                    : `${selectedPlatforms.length} platform${selectedPlatforms.length > 1 ? 's' : ''} selected — limit: ${limit?.toLocaleString() ?? '—'} chars`}
                </p>

                <PlatformSelector
                  selected={selectedPlatforms}
                  onChange={setSelectedPlatforms}
                />
              </section>

              {/* ── Character Counter + Validation Card ── */}
              <section className="card" aria-label="Character counter and validation">
                <h2 className="card-title">
                  <span className="icon">📊</span> Character Count
                </h2>

                <CharacterCounter count={count} limit={limit} />

                <div className="divider" />

                <ValidationMessage
                  count={count}
                  limit={limit}
                  selectedPlatforms={selectedPlatforms}
                  hashtagCount={stats.hashtags}
                />
              </section>

              {/* ── Media Upload Card ── */}
              <section className="card" aria-label="Media upload">
                <h2 className="card-title">
                  <span className="icon">🖼️</span> Attach Media
                </h2>

                <MediaUpload
                  media={media}
                  onUpload={handleMediaUpload}
                  onRemove={handleMediaRemove}
                />
              </section>

              {/* ── Action Bar ── */}
              <div className="action-bar">
                <button
                  className="btn btn-danger"
                  onClick={handleClear}
                  type="button"
                  aria-label="Clear post and reset"
                >
                  🗑️ Clear Post
                </button>

                {/* ── Save Draft Button (NEW) ── */}
                <button
                  id="save-draft-btn"
                  className="btn btn-draft"
                  onClick={handleSaveDraft}
                  disabled={isSaving}
                  type="button"
                  aria-label={activeDraftId ? 'Update existing draft' : 'Save as new draft'}
                  title={activeDraftId ? 'Update draft' : 'Save as draft'}
                >
                  {isSaving ? (
                    <>
                      <LoadingSpinner size="sm" color="#fff" />
                      Saving…
                    </>
                  ) : (
                    activeDraftId ? '✏️ Update Draft' : '💾 Save Draft'
                  )}
                </button>

                <button
                  className="btn btn-primary"
                  onClick={handlePublish}
                  disabled={!isValid}
                  type="button"
                  aria-label="Publish post"
                  title={!isValid ? 'Fix validation errors before publishing' : 'Publish post'}
                >
                  🚀 Publish
                </button>
              </div>
            </div>

            {/* ─── MIDDLE COLUMN (Preview + Stats) ─────────── */}
            <div className="col-preview" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

              {/* ── Live Preview Card ── */}
              <section className="card" aria-label="Live post preview">
                <h2 className="card-title">
                  <span className="icon">👁️</span> Live Preview
                </h2>

                <Preview
                  text={text}
                  selectedPlatforms={selectedPlatforms}
                  media={media}
                  count={count}
                  limit={limit}
                  isValid={isValid}
                />
              </section>

              {/* ── Post Statistics Card ── */}
              <section className="card" aria-label="Post statistics">
                <h2 className="card-title">
                  <span className="icon">📈</span> Post Statistics
                </h2>

                <PostStatistics text={text} />
              </section>

            </div>

            {/* ─── RIGHT COLUMN (Draft Panel) ──────────────── */}
            <div className="col-drafts">
              <DraftPanel
                onLoadDraft={handleLoadDraft}
                isPanelOpen={isPanelOpen}
                onTogglePanel={() => setIsPanelOpen((v) => !v)}
              />
            </div>

          </div>
        </main>

        {/* ═══════ TOAST NOTIFICATIONS ═══════════════════════════ */}
        <ToastContainer toasts={toasts} onRemove={removeToast} />
      </div>
    </DraftProvider>
  );
}