'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelCommissionPage } from './usePanelCommissionPage';

export function PanelCommissionPageClient({ children }: { children: ReactNode }) {
  const state = usePanelCommissionPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
