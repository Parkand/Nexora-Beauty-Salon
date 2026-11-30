'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelStaffPage } from './usePanelStaffPage';

export function PanelStaffPageClient({ children }: { children: ReactNode }) {
  const state = usePanelStaffPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
