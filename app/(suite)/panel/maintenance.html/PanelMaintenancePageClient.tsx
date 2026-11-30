'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelMaintenancePage } from './usePanelMaintenancePage';

export function PanelMaintenancePageClient({ children }: { children: ReactNode }) {
  const state = usePanelMaintenancePage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
