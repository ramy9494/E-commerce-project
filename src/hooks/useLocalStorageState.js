import { useState, useEffect } from "react";

export function useLocalStorageState(key, initialState) {
  const [value, setValue] = useState(function () {
    try {
      const stored = localStorage.getItem(key);
      if (!stored) return initialState;

      const parsed = JSON.parse(stored);

      // ensure typeof parsed matches typeof initialState  
      if (Array.isArray(initialState) && !Array.isArray(parsed)) {
        return initialState;
      }
      if (typeof parsed !== typeof initialState) {
        return initialState;
      }

      return parsed;
    } catch {
      return initialState;
    }
  });

  // Save to localStorage whenever state changes
  useEffect(
    function () {
      localStorage.setItem(key, JSON.stringify(value));
    },
    [value, key]
  );

  // Listen for storage change in OTHER tabs
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === key) {
        setValue(JSON.parse(event.newValue));
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [key]);

  return [value, setValue];
}
