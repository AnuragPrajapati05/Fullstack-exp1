/**
 * context/DraftContext.jsx
 * React Context for draft management — avoids prop drilling.
 *
 * Usage:
 *   Wrap the app in <DraftProvider>
 *   Consume via useDraftContext()
 *
 * Experiment 1.1.2 – Draft Management System
 */
import { createContext, useContext } from 'react';

// ── Context ───────────────────────────────────────────────────
export const DraftContext = createContext(null);

/**
 * Custom hook to consume DraftContext.
 * Throws if used outside DraftProvider.
 */
export function useDraftContext() {
  const ctx = useContext(DraftContext);
  if (!ctx) {
    throw new Error('useDraftContext must be used inside DraftProvider');
  }
  return ctx;
}

/**
 * DraftProvider
 * Accepts the value from useDrafts() hook and provides it to the tree.
 * The value is constructed in App.jsx to share the same text/platform state.
 */
export function DraftProvider({ children, value }) {
  return (
    <DraftContext.Provider value={value}>
      {children}
    </DraftContext.Provider>
  );
}
