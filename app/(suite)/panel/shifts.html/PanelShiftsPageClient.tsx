'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelShiftsPage } from './usePanelShiftsPage';

export function PanelShiftsPageClient({ children }: { children: ReactNode }) {
  const state = usePanelShiftsPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
