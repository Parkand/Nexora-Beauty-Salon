'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelServiceRunPage } from './usePanelServiceRunPage';

export function PanelServiceRunPageClient({ children }: { children: ReactNode }) {
  const state = usePanelServiceRunPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
