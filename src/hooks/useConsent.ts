import { useContext } from 'react';
import { ConsentContext } from '@/lib/consentContext';

export function useConsent() {
  return useContext(ConsentContext);
}
