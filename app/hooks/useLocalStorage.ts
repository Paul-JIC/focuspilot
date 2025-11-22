import { useState, useEffect } from 'react';

/**
 * Hook for syncing state with localStorage
 * Handles serialization, deserialization, and cross-tab synchronization
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  // State to store our value
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [isHydrated, setIsHydrated] = useState(false);

  // Initialize from localStorage on mount (client-side only)
  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        setStoredValue(JSON.parse(item, dateReviver));
      }
      setIsHydrated(true);
    } catch (error) {
      console.error(`Error loading ${key} from localStorage:`, error);
      setIsHydrated(true);
    }
  }, [key]);

  // Return a wrapped version of useState's setter function that persists to localStorage
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);

      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(`Error saving ${key} to localStorage:`, error);
    }
  };

  // Listen for changes in other tabs
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue) {
        try {
          setStoredValue(JSON.parse(e.newValue, dateReviver));
        } catch (error) {
          console.error(`Error syncing ${key} from other tab:`, error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key]);

  return [storedValue, setValue, isHydrated] as const;
}

/**
 * Helper to revive Date objects from JSON
 */
function dateReviver(key: string, value: any): any {
  const dateFields = ['createdAt', 'completedAt', 'deadline', 'reviewDate', 'startedAt', 'parkedAt', 'completedAt', 'generatedAt', 'weekStarting'];

  if (dateFields.includes(key) && typeof value === 'string') {
    return new Date(value);
  }

  return value;
}

/**
 * Clear all FocusPilot data from localStorage
 */
export function clearAllStorage() {
  if (typeof window === 'undefined') return;

  const focusPilotKeys = Object.keys(localStorage).filter(key => key.startsWith('focuspilot_'));
  focusPilotKeys.forEach(key => localStorage.removeItem(key));
}

/**
 * Export all FocusPilot data as JSON
 */
export function exportStorageData(): string {
  if (typeof window === 'undefined') return '{}';

  const data: Record<string, any> = {};
  const focusPilotKeys = Object.keys(localStorage).filter(key => key.startsWith('focuspilot_'));

  focusPilotKeys.forEach(key => {
    const value = localStorage.getItem(key);
    if (value) {
      data[key] = JSON.parse(value);
    }
  });

  return JSON.stringify(data, null, 2);
}

/**
 * Import FocusPilot data from JSON
 */
export function importStorageData(jsonData: string): boolean {
  if (typeof window === 'undefined') return false;

  try {
    const data = JSON.parse(jsonData);
    Object.entries(data).forEach(([key, value]) => {
      if (key.startsWith('focuspilot_')) {
        localStorage.setItem(key, JSON.stringify(value));
      }
    });
    return true;
  } catch (error) {
    console.error('Error importing data:', error);
    return false;
  }
}
