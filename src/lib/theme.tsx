import { createContext, useCallback, useContext, useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';

export type Theme = 'dark' | 'light';

interface ThemeContextValue {
  theme: Theme;
  toggle: (event?: MouseEvent<HTMLElement>) => void;
}

const STORAGE_KEY = 'pinflow-theme';

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'dark',
  toggle: () => {},
});

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  return 'dark';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  const applyThemeClass = useCallback((next: Theme) => {
    const root = document.documentElement;
    root.classList.toggle('dark', next === 'dark');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      const styles = getComputedStyle(root);
      const tokenColor = styles
        .getPropertyValue(next === 'dark' ? '--theme-meta-dark' : '--theme-meta-light')
        .trim();
      if (tokenColor) {
        meta.setAttribute('content', tokenColor);
      }
    }
  }, []);

  useEffect(() => {
    applyThemeClass(theme);
  }, [theme, applyThemeClass]);

  const toggle = useCallback(
    (event?: MouseEvent<HTMLElement>) => {
      const root = document.documentElement;
      const next: Theme = theme === 'dark' ? 'light' : 'dark';

      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }

      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reducedMotion) {
        applyThemeClass(next);
        setTheme(next);
        return;
      }

      let x = window.innerWidth - 40;
      let y = 28;
      if (event) {
        const rect = event.currentTarget.getBoundingClientRect();
        x = event.clientX || rect.left + rect.width / 2;
        y = event.clientY || rect.top + rect.height / 2;
      }
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
          finished: Promise<void>;
          skipTransition?: () => void;
        };
      };

      if (typeof doc.startViewTransition === 'function') {
        root.classList.add('theme-vt');

        const transition = doc.startViewTransition(() => {
          applyThemeClass(next);
          flushSync(() => {
            setTheme(next);
          });
        });

        const safetyTimer = window.setTimeout(() => {
          try {
            transition.skipTransition?.();
          } catch {
            // ignore
          }
          root.classList.remove('theme-vt');
        }, 750);

        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${Math.round(x)}px ${Math.round(y)}px)`,
                  `circle(${Math.ceil(radius)}px at ${Math.round(x)}px ${Math.round(y)}px)`,
                ],
              },
              {
                duration: 480,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                fill: 'forwards',
                pseudoElement: '::view-transition-new(root)',
              }
            );
          })
          .catch(() => {
            window.clearTimeout(safetyTimer);
            root.classList.remove('theme-vt');
          });

        transition.finished.finally(() => {
          window.clearTimeout(safetyTimer);
          root.classList.remove('theme-vt');
        });
        return;
      }

      // Fallback cross-fade disabling heavy blurs for 2 frames
      root.classList.add('theme-switching');
      applyThemeClass(next);
      setTheme(next);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          root.classList.remove('theme-switching');
        });
      });
    },
    [theme, applyThemeClass]
  );

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
