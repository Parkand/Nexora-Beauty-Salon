'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelQualityPage } from './usePanelQualityPage';

export function PanelQualityPageClient({ children }: { children: ReactNode }) {
  const state = usePanelQualityPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
