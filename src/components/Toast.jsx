/**
 * Toast.jsx
 * Custom toast notification system.
 * Exported hook: useToast()
 * Exported component: ToastContainer
 *
 * Usage:
 *   const { toasts, addToast } = useToast();
 *   addToast('Post published!', 'success');
 *   <ToastContainer toasts={toasts} onRemove={removeToast} />
 */
import { useState, useCallback } from 'react';

// ── Hook ─────────────────────────────────────────────────────
let toastIdCounter = 0;

export function useToast() {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info') => {
    const id = ++toastIdCounter;
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto-remove after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { toasts, addToast, removeToast };
}

// ── Toast icons ──────────────────────────────────────────────
const ICONS = {
  success: '✅',
  warning: '⚠️',
  error:   '❌',
  info:    '💬',
};

// ── ToastContainer component ─────────────────────────────────
export function ToastContainer({ toasts, onRemove }) {
  if (!toasts.length) return null;

  return (
    <div className="toast-container" role="region" aria-live="polite" aria-label="Notifications">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast toast-${toast.type}`}
          role="alert"
        >
          <span className="toast-icon">{ICONS[toast.type] || '💬'}</span>
          <span className="toast-msg">{toast.message}</span>
          <button
            onClick={() => onRemove(toast.id)}
            aria-label="Dismiss notification"
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.8rem',
              color: 'var(--text-muted)',
              padding: '0 4px',
              lineHeight: 1,
            }}
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
