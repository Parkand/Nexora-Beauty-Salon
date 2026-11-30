'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelReportDetailPage } from './usePanelReportDetailPage';

export function PanelReportDetailPageClient({ children }: { children: ReactNode }) {
  const state = usePanelReportDetailPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
