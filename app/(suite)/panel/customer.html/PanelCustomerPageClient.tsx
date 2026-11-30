'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelCustomerPage } from './usePanelCustomerPage';

export function PanelCustomerPageClient({ children }: { children: ReactNode }) {
  const state = usePanelCustomerPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
