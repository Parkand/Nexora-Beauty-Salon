'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelCalendarPage } from './usePanelCalendarPage';

export function PanelCalendarPageClient({ children }: { children: ReactNode }) {
  const state = usePanelCalendarPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
