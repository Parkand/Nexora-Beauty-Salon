'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelSuppliersPage } from './usePanelSuppliersPage';

export function PanelSuppliersPageClient({ children }: { children: ReactNode }) {
  const state = usePanelSuppliersPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
