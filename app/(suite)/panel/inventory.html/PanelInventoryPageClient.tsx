'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelInventoryPage } from './usePanelInventoryPage';

export function PanelInventoryPageClient({ children }: { children: ReactNode }) {
  const state = usePanelInventoryPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
