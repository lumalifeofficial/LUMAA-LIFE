import { useCallback, useEffect, useRef, useState } from 'react';

export function useMagnetic<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [style, setStyle] = useState<React.CSSProperties>({
    transform: 'translate3d(0, 0, 0)',
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof window === 'undefined' ||
      (typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      const triggerRadius = Math.max(rect.width, rect.height) / 2 + 80;
      if (dist < triggerRadius) {
        const tx = Math.max(-12, Math.min(12, dx * 0.3));
        const ty = Math.max(-12, Math.min(12, dy * 0.3));
        setStyle({ transform: `translate3d(${tx}px, ${ty}px, 0)` });
      } else {
        setStyle({ transform: 'translate3d(0, 0, 0)' });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const reset = useCallback(() => {
    setStyle({ transform: 'translate3d(0, 0, 0)' });
  }, []);

  return { ref, style, reset };
}
