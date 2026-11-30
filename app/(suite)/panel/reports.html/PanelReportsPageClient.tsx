'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelReportsPage } from './usePanelReportsPage';

export function PanelReportsPageClient({ children }: { children: ReactNode }) {
  const state = usePanelReportsPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
