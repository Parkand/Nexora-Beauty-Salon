'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelBranchesPage } from './usePanelBranchesPage';

export function PanelBranchesPageClient({ children }: { children: ReactNode }) {
  const state = usePanelBranchesPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
