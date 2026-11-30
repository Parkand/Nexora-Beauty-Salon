'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelAppointmentsPage } from './usePanelAppointmentsPage';

export function PanelAppointmentsPageClient({ children }: { children: ReactNode }) {
  const state = usePanelAppointmentsPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
