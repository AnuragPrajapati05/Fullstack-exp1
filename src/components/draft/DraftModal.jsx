/**
 * components/draft/DraftModal.jsx
 * Reusable modal for:
 *   - Delete confirmation
 *   - Rename draft
 *   - Clear All confirmation
 *
 * Props:
 *   type      {'delete' | 'rename' | 'clear-all'}
 *   draft     {Object|null}    – the draft being acted on
 *   onConfirm {Function}       – called with (value?) on confirm
 *   onCancel  {Function}       – called on cancel/close
 *
 * Experiment 1.1.2 – Draft Management System
 */
import { useEffect, useRef, useState, useCallback } from 'react';

const MODAL_CONFIG = {
  delete: {
    title: 'Delete Draft',
    icon: '🗑️',
    confirmLabel: 'Delete',
    confirmClass: 'modal-btn-danger',
    description: (draft) =>
      `Are you sure you want to delete "${draft?.title || 'this draft'}"? This cannot be undone.`,
  },
  rename: {
    title: 'Rename Draft',
    icon: '✏️',
    confirmLabel: 'Save',
    confirmClass: 'modal-btn-primary',
    description: () => 'Enter a new name for this draft:',
  },
  'clear-all': {
    title: 'Clear All Drafts',
    icon: '⚠️',
    confirmLabel: 'Delete All',
    confirmClass: 'modal-btn-danger',
    description: () => 'This will permanently delete all drafts. This action cannot be undone.',
  },
};

export default function DraftModal({ type, draft, onConfirm, onCancel }) {
  const config = MODAL_CONFIG[type] || MODAL_CONFIG.delete;
  const overlayRef = useRef(null);
  const inputRef   = useRef(null);
  const [renameValue, setRenameValue] = useState(draft?.title || '');

  // Focus trap: focus first element on open
  useEffect(() => {
    if (type === 'rename' && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    } else if (overlayRef.current) {
      const firstBtn = overlayRef.current.querySelector('button');
      firstBtn?.focus();
    }
  }, [type]);

  // Close on Escape
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onCancel();
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onCancel]);

  const handleConfirm = useCallback(() => {
    if (type === 'rename') {
      const trimmed = renameValue.trim();
      if (!trimmed) return;
      onConfirm(trimmed);
    } else {
      onConfirm();
    }
  }, [type, renameValue, onConfirm]);

  const handleOverlayClick = useCallback(
    (e) => { if (e.target === overlayRef.current) onCancel(); },
    [onCancel]
  );

  return (
    <div
      className="draft-modal-overlay"
      ref={overlayRef}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label={config.title}
    >
      <div className="draft-modal">
        {/* Header */}
        <div className="draft-modal-header">
          <span className="draft-modal-icon" aria-hidden="true">{config.icon}</span>
          <h3 className="draft-modal-title">{config.title}</h3>
          <button
            className="draft-modal-close"
            onClick={onCancel}
            aria-label="Close modal"
            type="button"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="draft-modal-body">
          <p className="draft-modal-description">
            {config.description(draft)}
          </p>

          {type === 'rename' && (
            <input
              ref={inputRef}
              type="text"
              className="draft-modal-input"
              value={renameValue}
              onChange={(e) => setRenameValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleConfirm()}
              placeholder="Draft name…"
              aria-label="New draft name"
              maxLength={80}
            />
          )}
        </div>

        {/* Footer */}
        <div className="draft-modal-footer">
          <button
            type="button"
            className="modal-btn modal-btn-ghost"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className={`modal-btn ${config.confirmClass}`}
            onClick={handleConfirm}
            disabled={type === 'rename' && !renameValue.trim()}
          >
            {config.confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
