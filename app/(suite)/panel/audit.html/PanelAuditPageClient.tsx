'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelAuditPage } from './usePanelAuditPage';

export function PanelAuditPageClient({ children }: { children: ReactNode }) {
  const state = usePanelAuditPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
