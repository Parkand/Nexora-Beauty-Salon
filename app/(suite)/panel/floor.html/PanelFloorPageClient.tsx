'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelFloorPage } from './usePanelFloorPage';

export function PanelFloorPageClient({ children }: { children: ReactNode }) {
  const state = usePanelFloorPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
