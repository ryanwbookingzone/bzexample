import { useEffect, useCallback } from 'react';

export interface KeyboardShortcut {
  key: string;
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  meta?: boolean; // Command on Mac, Windows key on Windows
}

export function useKeyboardShortcut(
  shortcut: KeyboardShortcut,
  callback: () => void,
  options: {
    enabled?: boolean;
    preventDefault?: boolean;
    stopPropagation?: boolean;
  } = {}
) {
  const {
    enabled = true,
    preventDefault = true,
    stopPropagation = true,
  } = options;

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!enabled) return;

      const keyMatches = event.key.toLowerCase() === shortcut.key.toLowerCase();
      const ctrlMatches = shortcut.ctrl ? event.ctrlKey || event.metaKey : !event.ctrlKey && !event.metaKey;
      const shiftMatches = shortcut.shift ? event.shiftKey : !event.shiftKey;
      const altMatches = shortcut.alt ? event.altKey : !event.altKey;
      const metaMatches = shortcut.meta ? event.metaKey : !event.metaKey;

      if (keyMatches && ctrlMatches && shiftMatches && altMatches && metaMatches) {
        if (preventDefault) {
          event.preventDefault();
        }
        if (stopPropagation) {
          event.stopPropagation();
        }
        callback();
      }
    },
    [shortcut, callback, enabled, preventDefault, stopPropagation]
  );

  useEffect(() => {
    if (!enabled) return;

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown, enabled]);
}

// Global keyboard shortcuts
export const KeyboardShortcuts = {
  // Navigation
  DASHBOARD: { key: 'd', ctrl: true },
  BOOKINGS: { key: 'b', ctrl: true },
  NEW_BOOKING: { key: 'n', ctrl: true },
  SEARCH: { key: 'k', ctrl: true },
  
  // Actions
  SAVE: { key: 's', ctrl: true },
  CANCEL: { key: 'Escape' },
  REFRESH: { key: 'r', ctrl: true },
  
  // UI
  TOGGLE_SIDEBAR: { key: 'b', ctrl: true, shift: true },
  TOGGLE_THEME: { key: 't', ctrl: true, shift: true },
  OPEN_COMMAND_PALETTE: { key: 'p', ctrl: true, shift: true },
  
  // Edit
  UNDO: { key: 'z', ctrl: true },
  REDO: { key: 'z', ctrl: true, shift: true },
  
  // Table
  NEXT_ROW: { key: 'ArrowDown' },
  PREV_ROW: { key: 'ArrowUp' },
  FIRST_ROW: { key: 'Home' },
  LAST_ROW: { key: 'End' },
};

// Hook for multiple shortcuts
export function useKeyboardShortcuts(
  shortcuts: Array<{
    shortcut: KeyboardShortcut;
    callback: () => void;
    enabled?: boolean;
  }>
) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      shortcuts.forEach(({ shortcut, callback, enabled = true }) => {
        if (!enabled) return;

        const keyMatches = event.key.toLowerCase() === shortcut.key.toLowerCase();
        const ctrlMatches = shortcut.ctrl ? event.ctrlKey || event.metaKey : !event.ctrlKey && !event.metaKey;
        const shiftMatches = shortcut.shift ? event.shiftKey : !event.shiftKey;
        const altMatches = shortcut.alt ? event.altKey : !event.altKey;
        const metaMatches = shortcut.meta ? event.metaKey : !event.metaKey;

        if (keyMatches && ctrlMatches && shiftMatches && altMatches && metaMatches) {
          // We don't prevent default here because multiple shortcuts might match
          // and it's complex to manage. Usually last one wins or all fire.
          // If needed, we can add logic. For now, just callback.
          callback();
        }
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts]); // Dependencies: re-bind if shortcuts array changes
}
