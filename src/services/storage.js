/**
 * services/storage.js
 * localStorage abstraction layer for draft persistence.
 *
 * Experiment 1.1.2 – Draft Management System
 */

const DRAFTS_KEY = 'smc_drafts_v2';
const ACTIVE_DRAFT_ID_KEY = 'smc_active_draft_id';
const THEME_KEY = 'smc_theme';

export const storageService = {
  /** Get all drafts from localStorage */
  getDrafts() {
    try {
      const raw = localStorage.getItem(DRAFTS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  /** Persist drafts array to localStorage */
  saveDrafts(drafts) {
    try {
      localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
      return true;
    } catch {
      console.error('Failed to save drafts to localStorage');
      return false;
    }
  },

  /** Get the currently active draft id */
  getActiveDraftId() {
    return localStorage.getItem(ACTIVE_DRAFT_ID_KEY) || null;
  },

  /** Set the active draft id */
  setActiveDraftId(id) {
    if (id) {
      localStorage.setItem(ACTIVE_DRAFT_ID_KEY, id);
    } else {
      localStorage.removeItem(ACTIVE_DRAFT_ID_KEY);
    }
  },

  /** Estimate storage used by drafts in KB */
  getStorageUsedKB() {
    try {
      const raw = localStorage.getItem(DRAFTS_KEY) || '';
      return (new Blob([raw]).size / 1024).toFixed(1);
    } catch {
      return '0';
    }
  },

  /** Clear all draft data */
  clearAll() {
    localStorage.removeItem(DRAFTS_KEY);
    localStorage.removeItem(ACTIVE_DRAFT_ID_KEY);
  },

  /** Get / set theme (for completeness, mirror the App.jsx key) */
  getTheme() {
    return localStorage.getItem(THEME_KEY) || 'light';
  },

  setTheme(theme) {
    localStorage.setItem(THEME_KEY, theme);
  },
};
