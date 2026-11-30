'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelAppointmentNewPage } from './usePanelAppointmentNewPage';

export function PanelAppointmentNewPageClient({ children }: { children: ReactNode }) {
  const state = usePanelAppointmentNewPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
