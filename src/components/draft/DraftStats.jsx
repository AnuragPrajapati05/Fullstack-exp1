/**
 * components/draft/DraftStats.jsx
 * Analytics cards displayed above the draft list.
 *
 * Shows: Total Drafts, Today's Drafts, Auto-Saved, Published, Storage Used.
 *
 * Experiment 1.1.2 – Draft Management System
 */
import React from 'react';
import { useDraftContext } from '../../context/DraftContext.jsx';

const STAT_DEFS = [
  { key: 'total',     label: 'Total',       icon: '📁', color: '#4f46e5' },
  { key: 'today',     label: 'Today',       icon: '📅', color: '#06b6d4' },
  { key: 'autoSaved', label: 'Auto-Saved',  icon: '⚡', color: '#f59e0b' },
  { key: 'published', label: 'Published',   icon: '🚀', color: '#10b981' },
];

const DraftStats = React.memo(function DraftStats() {
  const { draftStats } = useDraftContext();

  return (
    <div className="draft-stats-grid" aria-label="Draft analytics">
      {STAT_DEFS.map(({ key, label, icon, color }) => (
        <div
          key={key}
          className="draft-stat-card"
          style={{ '--stat-color': color }}
        >
          <span className="draft-stat-icon" aria-hidden="true">{icon}</span>
          <span className="draft-stat-value">{draftStats[key] ?? 0}</span>
          <span className="draft-stat-label">{label}</span>
        </div>
      ))}

      {/* Storage Used — full-width pill */}
      <div className="draft-stat-storage">
        <span aria-hidden="true">💾</span>
        <span>Storage: <strong>{draftStats.storageKB} KB</strong></span>
      </div>
    </div>
  );
});

export default DraftStats;
