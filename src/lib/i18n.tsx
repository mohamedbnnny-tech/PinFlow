import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { I18nContext, LANG_STORAGE_KEY } from '@/lib/i18nContext';
import { LANGUAGE_OPTIONS, TRANSLATIONS, type LocaleCode } from '@/lib/translations';

function getInitialLocale(): LocaleCode {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY) as LocaleCode | null;
    if (saved && saved in TRANSLATIONS) return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleCode>(getInitialLocale);

  const activeMeta = LANGUAGE_OPTIONS.find((l) => l.code === locale) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = activeMeta.dir;
  }, [locale, activeMeta.dir]);

  const setLocale = useCallback((next: LocaleCode) => {
    setLocaleState(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  return (
    <I18nContext.Provider
      value={{
        locale,
        dir: activeMeta.dir,
        t: TRANSLATIONS[locale],
        setLocale,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}
