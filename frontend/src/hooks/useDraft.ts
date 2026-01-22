import { useState, useEffect, useCallback } from 'react';

export interface DraftData {
  formData: { [key: string]: any };
  documents: number;
  timestamp: number;
}

/**
 * Custom hook for managing draft data in localStorage
 */
export const useDraft = (draftKey: string) => {
  const storageKey = `draft_${draftKey}`;

  const [draft, setDraft] = useState<DraftData | null>(null);

  // Load draft from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        setDraft(parsed);
      }
    } catch (error) {
      console.error('Failed to load draft:', error);
    }
  }, [storageKey]);

  // Save draft to localStorage
  const saveDraft = useCallback(
    (formData: { [key: string]: any }, documents: number = 0) => {
      try {
        const draftData: DraftData = {
          formData,
          documents,
          timestamp: Date.now(),
        };
        localStorage.setItem(storageKey, JSON.stringify(draftData));
        setDraft(draftData);
      } catch (error) {
        console.error('Failed to save draft:', error);
      }
    },
    [storageKey]
  );

  // Clear draft from localStorage
  const clearDraft = useCallback(() => {
    try {
      localStorage.removeItem(storageKey);
      setDraft(null);
    } catch (error) {
      console.error('Failed to clear draft:', error);
    }
  }, [storageKey]);

  // Auto-save draft with debounce
  const autoSave = useCallback(
    (formData: { [key: string]: any }, documents: number = 0) => {
      const timeoutId = setTimeout(() => {
        saveDraft(formData, documents);
      }, 2000); // Debounce 2 seconds

      return () => clearTimeout(timeoutId);
    },
    [saveDraft]
  );

  return {
    draft,
    saveDraft,
    clearDraft,
    autoSave,
    hasDraft: draft !== null,
  };
};

