'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelAppointmentPage } from './usePanelAppointmentPage';

export function PanelAppointmentPageClient({ children }: { children: ReactNode }) {
  const state = usePanelAppointmentPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
