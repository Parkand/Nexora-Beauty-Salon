'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelCashClosePage } from './usePanelCashClosePage';

export function PanelCashClosePageClient({ children }: { children: ReactNode }) {
  const state = usePanelCashClosePage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
