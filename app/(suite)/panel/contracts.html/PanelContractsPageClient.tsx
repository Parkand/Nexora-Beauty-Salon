'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelContractsPage } from './usePanelContractsPage';

export function PanelContractsPageClient({ children }: { children: ReactNode }) {
  const state = usePanelContractsPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
