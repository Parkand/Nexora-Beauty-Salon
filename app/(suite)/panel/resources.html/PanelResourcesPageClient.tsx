'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelResourcesPage } from './usePanelResourcesPage';

export function PanelResourcesPageClient({ children }: { children: ReactNode }) {
  const state = usePanelResourcesPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
