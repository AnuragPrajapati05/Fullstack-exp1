/**
 * components/draft/DraftSearch.jsx
 * Search input for filtering drafts by content/title/platform.
 *
 * Experiment 1.1.2 – Draft Management System
 */
import React, { useCallback } from 'react';
import { useDraftContext } from '../../context/DraftContext.jsx';

const DraftSearch = React.memo(function DraftSearch() {
  const { searchQuery, setSearchQuery } = useDraftContext();

  const handleChange = useCallback(
    (e) => setSearchQuery(e.target.value),
    [setSearchQuery]
  );

  const handleClear = useCallback(() => setSearchQuery(''), [setSearchQuery]);

  return (
    <div className="draft-search-wrap" role="search">
      <span className="draft-search-icon" aria-hidden="true">🔍</span>
      <input
        id="draft-search-input"
        type="search"
        className="draft-search-input"
        placeholder="Search drafts…"
        value={searchQuery}
        onChange={handleChange}
        aria-label="Search drafts by title, content or platform"
        autoComplete="off"
      />
      {searchQuery && (
        <button
          className="draft-search-clear"
          onClick={handleClear}
          aria-label="Clear search"
          type="button"
        >
          ✕
        </button>
      )}
    </div>
  );
});

export default DraftSearch;
