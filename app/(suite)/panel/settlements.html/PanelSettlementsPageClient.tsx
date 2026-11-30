'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelSettlementsPage } from './usePanelSettlementsPage';

export function PanelSettlementsPageClient({ children }: { children: ReactNode }) {
  const state = usePanelSettlementsPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
