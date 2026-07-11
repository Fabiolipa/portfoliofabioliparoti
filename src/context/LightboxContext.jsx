import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const LightboxContext = createContext(null);

export function LightboxProvider({ children }) {
  const [items, setItems] = useState([]);
  const [index, setIndex] = useState(null); // null = closed

  const open = useCallback((categoryItems, i) => {
    setItems(categoryItems);
    setIndex(Math.max(0, Math.min(categoryItems.length - 1, i)));
  }, []);

  const close = useCallback(() => setIndex(null), []);

  const go = useCallback((delta) => {
    setIndex((i) => {
      if (i === null) return null;
      return Math.max(0, Math.min(items.length - 1, i + delta));
    });
  }, [items]);

  const value = useMemo(
    () => ({ index, items, open, close, go }),
    [index, items, open, close, go],
  );

  return <LightboxContext.Provider value={value}>{children}</LightboxContext.Provider>;
}

export function useLightbox() {
  const ctx = useContext(LightboxContext);
  if (!ctx) throw new Error('useLightbox must be used within a LightboxProvider');
  return ctx;
}
