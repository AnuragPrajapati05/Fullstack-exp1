/**
 * components/draft/DraftPanel.jsx
 * Main Draft Management Panel — sidebar on desktop, bottom section on mobile.
 *
 * Composes:
 *  - DraftStats
 *  - DraftSearch
 *  - DraftFilters
 *  - DraftToolbar
 *  - DraftCard list (with virtualization hint for 100+ items)
 *
 * Experiment 1.1.2 – Draft Management System
 */
import React, { useCallback, useState, lazy, Suspense } from 'react';
import { useDraftContext } from '../../context/DraftContext.jsx';
import DraftSearch from './DraftSearch.jsx';
import DraftFilters from './DraftFilters.jsx';
import DraftToolbar from './DraftToolbar.jsx';
import DraftStats from './DraftStats.jsx';
import DraftCard from './DraftCard.jsx';
import DraftModal from './DraftModal.jsx';
import LoadingSpinner from '../LoadingSpinner.jsx';

// Skeleton loader for the draft list
function DraftListSkeleton() {
  return (
    <div className="draft-list-skeleton" aria-busy="true" aria-label="Loading drafts">
      {[1, 2, 3].map((n) => (
        <div key={n} className="draft-skeleton-card">
          <div className="skeleton-line skeleton-title" />
          <div className="skeleton-line skeleton-text" />
          <div className="skeleton-line skeleton-meta" />
        </div>
      ))}
    </div>
  );
}

// Empty state
function EmptyDrafts({ hasFilter }) {
  return (
    <div className="draft-empty" aria-live="polite">
      <span className="draft-empty-icon" aria-hidden="true">📭</span>
      <p className="draft-empty-title">
        {hasFilter ? 'No drafts match your search' : 'No drafts yet'}
      </p>
      <p className="draft-empty-hint">
        {hasFilter
          ? 'Try adjusting your search or filters.'
          : 'Click "Save Draft" to save your current post.'}
      </p>
    </div>
  );
}

// ── Main panel ────────────────────────────────────────────────
const DraftPanel = React.memo(function DraftPanel({ onLoadDraft, isPanelOpen, onTogglePanel }) {
  const {
    sortedDrafts,
    isLoading,
    loadingOp,
    drafts,
    searchQuery,
    filterPlatform,
    clearAllDrafts,
    lastAutoSaveTime,
  } = useDraftContext();

  const [showClearModal, setShowClearModal] = useState(false);

  const hasFilter = searchQuery.length > 0 || filterPlatform !== 'all';

  const handleClearAll = useCallback(async () => {
    setShowClearModal(false);
    await clearAllDrafts();
  }, [clearAllDrafts]);

  const handleLoadDraft = useCallback(
    (draft) => onLoadDraft(draft),
    [onLoadDraft]
  );

  // Format auto-save timestamp
  const autoSaveLabel = lastAutoSaveTime
    ? `Auto saved at ${lastAutoSaveTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`
    : null;

  return (
    <>
      <aside className={`draft-panel${isPanelOpen ? ' draft-panel-open' : ''}`} aria-label="Draft Management Panel">
        {/* ── Panel Header ── */}
        <div className="draft-panel-header">
          <div className="draft-panel-title-row">
            <h2 className="draft-panel-title">
              <span aria-hidden="true">📂</span> Drafts
              {drafts.length > 0 && (
                <span className="draft-count-badge">{drafts.length}</span>
              )}
            </h2>

            {/* Mobile toggle button */}
            <button
              type="button"
              className="draft-panel-toggle"
              onClick={onTogglePanel}
              aria-expanded={isPanelOpen}
              aria-label={isPanelOpen ? 'Collapse draft panel' : 'Expand draft panel'}
            >
              {isPanelOpen ? '▲' : '▼'}
            </button>
          </div>

          {/* Auto-save indicator */}
          {autoSaveLabel && (
            <div className="draft-autosave-indicator" aria-live="polite">
              <span aria-hidden="true">⚡</span> {autoSaveLabel}
            </div>
          )}
        </div>

        {/* ── Collapsible body ── */}
        <div className={`draft-panel-body${isPanelOpen ? '' : ' draft-panel-body-collapsed'}`}>
          {/* Analytics stats */}
          <DraftStats />

          {/* Search */}
          <DraftSearch />

          {/* Platform filters */}
          <DraftFilters />

          {/* Sort toolbar */}
          <DraftToolbar onClearAll={() => setShowClearModal(true)} />

          {/* Draft list */}
          <div className="draft-list" role="list" aria-label="Saved drafts">
            {loadingOp === 'listing' ? (
              <DraftListSkeleton />
            ) : sortedDrafts.length === 0 ? (
              <EmptyDrafts hasFilter={hasFilter} />
            ) : (
              sortedDrafts.map((draft) => (
                <div key={draft.id} role="listitem">
                  <DraftCard draft={draft} onLoad={handleLoadDraft} />
                </div>
              ))
            )}
          </div>

          {/* Loading overlay for save/delete ops */}
          {(loadingOp === 'saving' || loadingOp === 'deleting' || loadingOp === 'loading') && (
            <div className="draft-panel-loading-overlay" aria-live="polite">
              <LoadingSpinner size="md" color="var(--primary)" />
              <span>
                {loadingOp === 'saving' ? 'Saving…' :
                 loadingOp === 'deleting' ? 'Deleting…' :
                 'Loading…'}
              </span>
            </div>
          )}
        </div>
      </aside>

      {/* Clear All confirmation modal */}
      {showClearModal && (
        <DraftModal
          type="clear-all"
          draft={null}
          onConfirm={handleClearAll}
          onCancel={() => setShowClearModal(false)}
        />
      )}
    </>
  );
});

export default DraftPanel;
