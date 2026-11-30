'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelStaffProfilePage } from './usePanelStaffProfilePage';

export function PanelStaffProfilePageClient({ children }: { children: ReactNode }) {
  const state = usePanelStaffProfilePage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
