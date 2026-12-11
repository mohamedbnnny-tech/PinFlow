import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ThemeProvider } from '@/lib/theme.tsx';
import { ConsentProvider } from '@/lib/consent.tsx';
import { I18nProvider } from '@/lib/i18n.tsx';
import './styles/tokens.css';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <I18nProvider>
        <ConsentProvider>
          <App />
        </ConsentProvider>
      </I18nProvider>
    </ThemeProvider>
  </StrictMode>
);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).catch(() => {
      // Service worker registration failed silently
    });
  });
}
