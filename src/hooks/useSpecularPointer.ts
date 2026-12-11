import { useRef, type PointerEvent } from 'react';

/**
 * Pointer-tracking specular highlight hook for iOS Liquid Glass surfaces.
 */
export function useSpecularPointer<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  const onPointerMove = (e: PointerEvent<T>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    el.style.setProperty('--mx', `${x.toFixed(1)}%`);
    el.style.setProperty('--my', `${y.toFixed(1)}%`);
    el.style.setProperty('--specular-opacity', '0.75');
  };

  const onPointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--specular-opacity', '0.35');
  };

  return { ref, onPointerMove, onPointerLeave };
}
