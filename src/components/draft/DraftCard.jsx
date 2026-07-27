/**
 * components/draft/DraftCard.jsx
 * Individual draft card in the Draft Panel.
 *
 * Displays:
 *  - Draft title (first 40 chars)
 *  - Status badge (Draft / Edited / Auto-Saved / Ready / Published)
 *  - Creation date + last modified date
 *  - Platform icons
 *  - Action buttons: Load, Duplicate, Rename, Delete
 *
 * Experiment 1.1.2 – Draft Management System
 */
import React, { useCallback, useState } from 'react';
import { useDraftContext } from '../../context/DraftContext.jsx';
import DraftModal from './DraftModal.jsx';

// ── Status badge config ───────────────────────────────────────
const STATUS_CONFIG = {
  draft:       { label: 'Draft',      color: '#64748b', bg: 'rgba(100,116,139,0.12)' },
  edited:      { label: 'Edited',     color: '#4f46e5', bg: 'rgba(79,70,229,0.12)'  },
  'auto-saved':{ label: 'Auto Saved', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  ready:       { label: 'Ready',      color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
  published:   { label: 'Published',  color: '#06b6d4', bg: 'rgba(6,182,212,0.12)'  },
};

// ── Platform label map ────────────────────────────────────────
const PLATFORM_LABELS = {
  twitter:   'X',
  linkedin:  'LinkedIn',
  facebook:  'Facebook',
  instagram: 'Instagram',
  threads:   'Threads',
};

// ── Date formatter ────────────────────────────────────────────
function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

// ── DraftCard ─────────────────────────────────────────────────
const DraftCard = React.memo(function DraftCard({ draft, onLoad }) {
  const { activeDraftId, deleteDraft, duplicateDraft, renameDraft, isDeleting } =
    useDraftContext();

  const [modal, setModal] = useState(null); // null | 'delete' | 'rename'
  const isActive = activeDraftId === draft.id;

  const statusCfg = STATUS_CONFIG[draft.status] || STATUS_CONFIG.draft;

  const handleLoad = useCallback(() => {
    onLoad(draft);
  }, [draft, onLoad]);

  const handleDuplicate = useCallback(() => {
    duplicateDraft(draft.id);
  }, [draft.id, duplicateDraft]);

  const handleDeleteConfirm = useCallback(async () => {
    setModal(null);
    await deleteDraft(draft.id);
  }, [draft.id, deleteDraft]);

  const handleRenameConfirm = useCallback(async (newTitle) => {
    setModal(null);
    await renameDraft(draft.id, newTitle);
  }, [draft.id, renameDraft]);

  return (
    <>
      <article
        className={`draft-card${isActive ? ' draft-card-active' : ''}`}
        aria-label={`Draft: ${draft.title}`}
        tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleLoad()}
      >
        {/* Top row: title + status badge */}
        <div className="draft-card-header">
          <span className="draft-card-icon" aria-hidden="true">📝</span>
          <div className="draft-card-title-wrap">
            <h3 className="draft-card-title" title={draft.title}>
              {draft.title?.slice(0, 40) || 'Untitled Draft'}
            </h3>
            <span
              className="draft-card-status"
              style={{ color: statusCfg.color, background: statusCfg.bg }}
              aria-label={`Status: ${statusCfg.label}`}
            >
              {statusCfg.label}
            </span>
          </div>
        </div>

        {/* Text preview */}
        {draft.text && (
          <p className="draft-card-preview">
            {draft.text.trim().slice(0, 80)}{draft.text.trim().length > 80 ? '…' : ''}
          </p>
        )}

        {/* Meta: dates */}
        <div className="draft-card-meta">
          <span title="Created">📅 {formatDate(draft.createdAt)}</span>
          {draft.updatedAt !== draft.createdAt && (
            <span title="Last edited">✏️ {formatDate(draft.updatedAt)}</span>
          )}
        </div>

        {/* Platforms */}
        {draft.platforms?.length > 0 && (
          <div className="draft-card-platforms" aria-label="Platforms">
            {draft.platforms.map((p) => (
              <span key={p} className="draft-platform-pill">
                {PLATFORM_LABELS[p] || p}
              </span>
            ))}
          </div>
        )}

        {/* Stats row */}
        {(draft.charCount > 0 || draft.wordCount > 0) && (
          <div className="draft-card-stats">
            {draft.charCount > 0 && <span>{draft.charCount} chars</span>}
            {draft.wordCount > 0 && <span>{draft.wordCount} words</span>}
            {draft.hashtags?.length > 0 && <span>{draft.hashtags.length} #tags</span>}
          </div>
        )}

        {/* Action buttons */}
        <div className="draft-card-actions">
          <button
            type="button"
            className="draft-action-btn draft-action-load"
            onClick={handleLoad}
            aria-label={`Load draft: ${draft.title}`}
            title="Load this draft"
          >
            📂 Load
          </button>

          <button
            type="button"
            className="draft-action-btn draft-action-dup"
            onClick={handleDuplicate}
            aria-label={`Duplicate draft: ${draft.title}`}
            title="Duplicate"
          >
            📋
          </button>

          <button
            type="button"
            className="draft-action-btn draft-action-rename"
            onClick={() => setModal('rename')}
            aria-label={`Rename draft: ${draft.title}`}
            title="Rename"
          >
            ✏️
          </button>

          <button
            type="button"
            className="draft-action-btn draft-action-delete"
            onClick={() => setModal('delete')}
            disabled={isDeleting}
            aria-label={`Delete draft: ${draft.title}`}
            title="Delete"
          >
            🗑️
          </button>
        </div>

        {/* Active indicator */}
        {isActive && (
          <div className="draft-card-active-badge" aria-label="Currently editing">
            ✎ Editing
          </div>
        )}
      </article>

      {/* Modals */}
      {modal === 'delete' && (
        <DraftModal
          type="delete"
          draft={draft}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setModal(null)}
        />
      )}
      {modal === 'rename' && (
        <DraftModal
          type="rename"
          draft={draft}
          onConfirm={handleRenameConfirm}
          onCancel={() => setModal(null)}
        />
      )}
    </>
  );
});

export default DraftCard;
