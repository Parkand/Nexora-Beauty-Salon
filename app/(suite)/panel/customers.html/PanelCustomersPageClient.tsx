'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelCustomersPage } from './usePanelCustomersPage';

export function PanelCustomersPageClient({ children }: { children: ReactNode }) {
  const state = usePanelCustomersPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
