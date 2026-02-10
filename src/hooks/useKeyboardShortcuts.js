import { useEffect, useCallback } from 'react';

/**
 * Custom hook to register global keyboard shortcuts.
 * @param {Array<{ key: string, ctrl?: boolean, handler: Function, description: string }>} shortcuts
 */
export function useKeyboardShortcuts(shortcuts) {
  const handleKeyDown = useCallback(
    (e) => {
      for (const shortcut of shortcuts) {
        const ctrlMatch = shortcut.ctrl ? (e.ctrlKey || e.metaKey) : true;
        const keyMatch = e.key.toLowerCase() === shortcut.key.toLowerCase();

        if (ctrlMatch && keyMatch) {
          // Don't trigger when typing in inputs
          const tag = e.target.tagName;
          if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

          e.preventDefault();
          shortcut.handler();
          return;
        }
      }
    },
    [shortcuts]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}
