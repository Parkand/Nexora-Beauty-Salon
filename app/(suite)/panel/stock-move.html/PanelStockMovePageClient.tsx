'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelStockMovePage } from './usePanelStockMovePage';

export function PanelStockMovePageClient({ children }: { children: ReactNode }) {
  const state = usePanelStockMovePage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
