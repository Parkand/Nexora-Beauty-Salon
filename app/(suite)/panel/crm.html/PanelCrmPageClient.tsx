'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelCrmPage } from './usePanelCrmPage';

export function PanelCrmPageClient({ children }: { children: ReactNode }) {
  const state = usePanelCrmPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
