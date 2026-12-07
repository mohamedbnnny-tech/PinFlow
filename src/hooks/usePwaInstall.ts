import { useCallback, useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DISMISS_BANNER_KEY = 'pinflow-install-banner-dismissed';
export const OPEN_INSTALL_GUIDE_EVENT = 'pinflow:open-install-guide';

let cachedPromptEvent: BeforeInstallPromptEvent | null = null;

function isStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

function isIOSSafariBrowser(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent;
  const isAppleTouchDevice =
    /iPhone|iPad|iPod/i.test(ua) ||
    (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
  const isSafariEngine =
    /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|Chrome|Android/i.test(ua);
  return isAppleTouchDevice && isSafariEngine;
}

export function usePwaInstall() {
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(
    () => cachedPromptEvent
  );
  const [installed, setInstalled] = useState<boolean>(isStandaloneMode);
  const [bannerDismissed, setBannerDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(DISMISS_BANNER_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [isIOSSafari] = useState<boolean>(isIOSSafariBrowser);

  const dismissBanner = useCallback(() => {
    setBannerDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_BANNER_KEY, '1');
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    setInstalled(isStandaloneMode());

    const standaloneQuery = window.matchMedia('(display-mode: standalone)');
    const onDisplayChange = (e: MediaQueryListEvent) => {
      if (e.matches) setInstalled(true);
    };

    const onBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      cachedPromptEvent = e as BeforeInstallPromptEvent;
      setPromptEvent(cachedPromptEvent);
    };

    const onInstalled = () => {
      cachedPromptEvent = null;
      setInstalled(true);
      setPromptEvent(null);
    };

    standaloneQuery.addEventListener('change', onDisplayChange);
    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('appinstalled', onInstalled);

    return () => {
      standaloneQuery.removeEventListener('change', onDisplayChange);
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const triggerInstall = useCallback(async () => {
    const activePrompt = promptEvent || cachedPromptEvent;
    if (activePrompt) {
      try {
        await activePrompt.prompt();
        const { outcome } = await activePrompt.userChoice;
        if (outcome === 'accepted') {
          cachedPromptEvent = null;
          setInstalled(true);
          setPromptEvent(null);
          return true;
        }
        return false;
      } catch {
        // Fallback to guided install instructions if prompt() fails
      }
    }

    window.dispatchEvent(new CustomEvent(OPEN_INSTALL_GUIDE_EVENT));
    return false;
  }, [promptEvent]);

  return {
    canNativeInstall: !!(promptEvent || cachedPromptEvent),
    showInstallButton: !installed,
    showInstallBanner: !installed && !bannerDismissed,
    installed,
    isIOSSafari,
    triggerInstall,
    dismissBanner,
  };
}
