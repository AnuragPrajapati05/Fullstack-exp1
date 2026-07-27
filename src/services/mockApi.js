/**
 * services/mockApi.js
 * Simulates a backend REST API for draft management.
 * All operations return Promises with a realistic 800ms delay.
 *
 * Experiment 1.1.2 – Draft Management System
 */

import { storageService } from './storage.js';

/** Simulate network latency */
const delay = (ms = 800) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Mock API surface
 */
export const mockApi = {
  /**
   * Save a new draft.
   * @param {Object} draftData - The draft payload (text, platforms, media, etc.)
   * @returns {Promise<Object>} - The saved draft with generated id and timestamps
   */
  async saveDraft(draftData) {
    await delay();
    const drafts = storageService.getDrafts();

    const newDraft = {
      id: `draft_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      ...draftData,
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: 1,
    };

    storageService.saveDrafts([...drafts, newDraft]);
    return { success: true, draft: newDraft };
  },

  /**
   * Load a single draft by id.
   * @param {string} id
   * @returns {Promise<Object>}
   */
  async loadDraft(id) {
    await delay(400);
    const drafts = storageService.getDrafts();
    const draft = drafts.find((d) => d.id === id);
    if (!draft) throw new Error(`Draft ${id} not found`);
    return { success: true, draft };
  },

  /**
   * Update an existing draft.
   * @param {string} id
   * @param {Object} updates
   * @returns {Promise<Object>}
   */
  async updateDraft(id, updates) {
    await delay();
    const drafts = storageService.getDrafts();
    const idx = drafts.findIndex((d) => d.id === id);
    if (idx === -1) throw new Error(`Draft ${id} not found`);

    const updated = {
      ...drafts[idx],
      ...updates,
      id, // preserve id
      updatedAt: new Date().toISOString(),
      version: (drafts[idx].version || 1) + 1,
    };

    const next = [...drafts];
    next[idx] = updated;
    storageService.saveDrafts(next);
    return { success: true, draft: updated };
  },

  /**
   * Delete a draft by id.
   * @param {string} id
   * @returns {Promise<Object>}
   */
  async deleteDraft(id) {
    await delay();
    const drafts = storageService.getDrafts();
    const next = drafts.filter((d) => d.id !== id);
    storageService.saveDrafts(next);
    return { success: true, deletedId: id };
  },

  /**
   * Duplicate a draft (creates a new copy with 'Copy of …' title).
   * @param {string} id
   * @returns {Promise<Object>}
   */
  async duplicateDraft(id) {
    await delay(600);
    const drafts = storageService.getDrafts();
    const original = drafts.find((d) => d.id === id);
    if (!original) throw new Error(`Draft ${id} not found`);

    const copy = {
      ...original,
      id: `draft_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      title: `Copy of ${original.title || original.text?.slice(0, 30) || 'Draft'}`,
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: 1,
    };

    storageService.saveDrafts([...drafts, copy]);
    return { success: true, draft: copy };
  },

  /**
   * Auto-save a draft (upsert by id).
   * @param {string|null} id - null to create a new draft
   * @param {Object} draftData
   * @returns {Promise<Object>}
   */
  async autoSaveDraft(id, draftData) {
    await delay(300); // faster for auto-save
    const drafts = storageService.getDrafts();

    if (id) {
      const idx = drafts.findIndex((d) => d.id === id);
      if (idx !== -1) {
        const updated = {
          ...drafts[idx],
          ...draftData,
          id,
          status: 'auto-saved',
          updatedAt: new Date().toISOString(),
        };
        const next = [...drafts];
        next[idx] = updated;
        storageService.saveDrafts(next);
        return { success: true, draft: updated };
      }
    }

    // Create new
    const newDraft = {
      id: `draft_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      ...draftData,
      status: 'auto-saved',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: 1,
    };
    storageService.saveDrafts([...drafts, newDraft]);
    return { success: true, draft: newDraft };
  },

  /**
   * Mark a draft as published.
   * @param {string} id
   * @returns {Promise<Object>}
   */
  async markPublished(id) {
    await delay(400);
    return mockApi.updateDraft(id, { status: 'published' });
  },

  /**
   * Clear all drafts.
   * @returns {Promise<Object>}
   */
  async clearAllDrafts() {
    await delay(500);
    storageService.saveDrafts([]);
    return { success: true };
  },
};
