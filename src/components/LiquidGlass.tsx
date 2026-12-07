import { useEffect, useRef, useState, type PointerEvent } from 'react';

/**
 * Enables subtle SVG displacement refraction on Chromium engines only.
 * iOS / WebKit uses the pure CSS Liquid Glass implementation without SVG filters.
 */
export function ChromiumRefractionFilter() {
  const [isChromium, setIsChromium] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent;
    const hasChromeBrand = 'chrome' in window;
    const isAppleWebKit = /AppleWebKit/i.test(ua) && !/Chrome|Chromium|Edg/i.test(ua);
    const chromium = hasChromeBrand && !isAppleWebKit;

    document.documentElement.classList.toggle('is-chromium', chromium);
    setIsChromium(chromium);

    return () => {
      document.documentElement.classList.remove('is-chromium');
    };
  }, []);

  if (!isChromium) return null;

  return (
    <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
      <defs>
        <filter id="pinflow-liquid-refract" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.018"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="5"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}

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
