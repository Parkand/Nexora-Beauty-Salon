'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelSegmentsPage } from './usePanelSegmentsPage';

export function PanelSegmentsPageClient({ children }: { children: ReactNode }) {
  const state = usePanelSegmentsPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
