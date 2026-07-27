/**
 * components/draft/DraftFilters.jsx
 * Platform filter buttons for the Draft Panel.
 *
 * Experiment 1.1.2 – Draft Management System
 */
import React, { useCallback } from 'react';
import { useDraftContext } from '../../context/DraftContext.jsx';

const FILTER_OPTIONS = [
  { id: 'all',       label: 'All',       icon: '📋' },
  { id: 'linkedin',  label: 'LinkedIn',  icon: '💼' },
  { id: 'twitter',   label: 'X',         icon: '🐦' },
  { id: 'instagram', label: 'Instagram', icon: '📸' },
  { id: 'facebook',  label: 'Facebook',  icon: '📘' },
  { id: 'threads',   label: 'Threads',   icon: '🧵' },
];

const DraftFilters = React.memo(function DraftFilters() {
  const { filterPlatform, setFilterPlatform, platformCounts } = useDraftContext();

  const handleSelect = useCallback(
    (id) => setFilterPlatform(id),
    [setFilterPlatform]
  );

  return (
    <div className="draft-filters" role="group" aria-label="Filter drafts by platform">
      {FILTER_OPTIONS.map(({ id, label, icon }) => {
        const count = id === 'all' ? undefined : platformCounts[id] || 0;
        const isActive = filterPlatform === id;

        return (
          <button
            key={id}
            type="button"
            className={`draft-filter-btn${isActive ? ' active' : ''}`}
            onClick={() => handleSelect(id)}
            aria-pressed={isActive}
            aria-label={`Filter by ${label}${count !== undefined ? `, ${count} drafts` : ''}`}
          >
            <span className="draft-filter-icon" aria-hidden="true">{icon}</span>
            <span className="draft-filter-label">{label}</span>
            {count !== undefined && count > 0 && (
              <span className="draft-filter-count">{count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
});

export default DraftFilters;
