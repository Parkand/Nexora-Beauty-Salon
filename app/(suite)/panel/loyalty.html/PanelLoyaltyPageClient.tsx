'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelLoyaltyPage } from './usePanelLoyaltyPage';

export function PanelLoyaltyPageClient({ children }: { children: ReactNode }) {
  const state = usePanelLoyaltyPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
