import { useEffect, useRef } from 'react';

export function useTVFocus(containerRef) {
  const focusIndex = useRef(0);
  const focusable = useRef([]);

  useEffect(() => {
    if (!containerRef.current) return;
    focusable.current = containerRef.current.querySelectorAll(
      '[tabindex="0"], button, a, [role="button"]'
    );
    if (focusable.current.length > 0) {
      focusable.current[0]?.focus();
    }
  }, [containerRef]);

  useEffect(() => {
    const handleKey = (e) => {
      const items = containerRef.current?.querySelectorAll(
        '[tabindex="0"], button, a, [role="button"]'
      );
      if (!items || items.length === 0) return;

      const current = document.activeElement;
      let idx = Array.from(items).indexOf(current);

      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          e.preventDefault();
          idx = (idx + 1) % items.length;
          items[idx]?.focus();
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault();
          idx = (idx - 1 + items.length) % items.length;
          items[idx]?.focus();
          break;
        case 'Enter':
        case ' ':
          e.preventDefault();
          current?.click();
          break;
      }
    };

    if (containerRef.current) {
      containerRef.current.addEventListener('keydown', handleKey);
      return () => containerRef.current?.removeEventListener('keydown', handleKey);
    }
  }, [containerRef]);

  return { focusIndex };
}
