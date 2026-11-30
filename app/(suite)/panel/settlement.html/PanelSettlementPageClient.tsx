'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelSettlementPage } from './usePanelSettlementPage';

export function PanelSettlementPageClient({ children }: { children: ReactNode }) {
  const state = usePanelSettlementPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
