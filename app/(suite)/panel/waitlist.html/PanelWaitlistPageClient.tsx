'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelWaitlistPage } from './usePanelWaitlistPage';

export function PanelWaitlistPageClient({ children }: { children: ReactNode }) {
  const state = usePanelWaitlistPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
