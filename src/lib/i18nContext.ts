import { createContext } from 'react';
import { TRANSLATIONS, type LocaleCode, type Translations } from '@/lib/translations';

export const LANG_STORAGE_KEY = 'pinflow-lang';

export interface I18nContextValue {
  locale: LocaleCode;
  dir: 'ltr' | 'rtl';
  t: Translations;
  setLocale: (code: LocaleCode) => void;
}

export const I18nContext = createContext<I18nContextValue>({
  locale: 'en',
  dir: 'ltr',
  t: TRANSLATIONS.en,
  setLocale: () => {},
});
