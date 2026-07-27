/**
 * components/draft/DraftToolbar.jsx
 * Sort dropdown + Clear All button for the Draft Panel.
 *
 * Experiment 1.1.2 – Draft Management System
 */
import React, { useCallback } from 'react';
import { useDraftContext } from '../../context/DraftContext.jsx';

const SORT_OPTIONS = [
  { value: 'newest',      label: 'Newest First'    },
  { value: 'oldest',      label: 'Oldest First'    },
  { value: 'alpha',       label: 'Alphabetical'    },
  { value: 'recent-edit', label: 'Recently Edited' },
];

const DraftToolbar = React.memo(function DraftToolbar({ onClearAll }) {
  const { sortOrder, setSortOrder, drafts, isSaving, isDeleting } = useDraftContext();

  const handleSort = useCallback(
    (e) => setSortOrder(e.target.value),
    [setSortOrder]
  );

  return (
    <div className="draft-toolbar">
      <div className="draft-toolbar-left">
        <label htmlFor="draft-sort" className="sr-only">Sort drafts</label>
        <select
          id="draft-sort"
          className="draft-sort-select"
          value={sortOrder}
          onChange={handleSort}
          aria-label="Sort drafts"
        >
          {SORT_OPTIONS.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      {drafts.length > 0 && (
        <button
          type="button"
          className="draft-clear-all-btn"
          onClick={onClearAll}
          disabled={isSaving || isDeleting}
          aria-label="Clear all drafts"
          title="Delete all drafts"
        >
          🗑️ Clear All
        </button>
      )}
    </div>
  );
});

export default DraftToolbar;
