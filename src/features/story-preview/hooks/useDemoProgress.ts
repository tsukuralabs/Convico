import { useCallback, useEffect, useState } from 'react';
import type { DemoSessionState } from '../types/storyPreview.types';

const STORAGE_KEY = 'convico_prototype_demo_progress_v1';

export function useDemoProgress() {
  const [savedSession, setSavedSession] = useState<DemoSessionState | null>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as DemoSessionState;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        try {
          setSavedSession(event.newValue ? (JSON.parse(event.newValue) as DemoSessionState) : null);
        } catch {
          setSavedSession(null);
        }
      }
    };
    const onCustomSync = (event: Event) => {
      const detail = (event as CustomEvent<DemoSessionState | null>).detail;
      setSavedSession(detail);
    };

    window.addEventListener('storage', onStorage);
    window.addEventListener('convico-demo-progress', onCustomSync);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('convico-demo-progress', onCustomSync);
    };
  }, []);

  const persistSession = useCallback((session: DemoSessionState | null) => {
    setSavedSession(session);
    try {
      if (session) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota or privacy-mode restrictions gracefully
    }
    window.dispatchEvent(new CustomEvent('convico-demo-progress', { detail: session }));
  }, []);

  return { savedSession, persistSession };
}
