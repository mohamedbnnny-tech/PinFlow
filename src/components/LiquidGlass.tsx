import { useEffect, useState } from 'react';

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
