'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelAccountingPage } from './usePanelAccountingPage';

export function PanelAccountingPageClient({ children }: { children: ReactNode }) {
  const state = usePanelAccountingPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
