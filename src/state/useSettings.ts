import { useEffect, useState } from 'react';

const STORAGE_KEY = 'give-take:sound-enabled';

export function useSettings() {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    // Storage can be missing or blocked (private browsing, sandboxed frames); reading it then
    // throws, which would otherwise blank the whole app.
    try {
      return localStorage.getItem(STORAGE_KEY) !== 'false';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(soundEnabled));
    } catch {
      // The choice just isn't remembered.
    }
  }, [soundEnabled]);

  return { soundEnabled, setSoundEnabled };
}
