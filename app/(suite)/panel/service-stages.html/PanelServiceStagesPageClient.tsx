'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelServiceStagesPage } from './usePanelServiceStagesPage';

export function PanelServiceStagesPageClient({ children }: { children: ReactNode }) {
  const state = usePanelServiceStagesPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
