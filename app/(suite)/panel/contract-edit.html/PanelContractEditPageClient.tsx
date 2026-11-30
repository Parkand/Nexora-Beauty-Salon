'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelContractEditPage } from './usePanelContractEditPage';

export function PanelContractEditPageClient({ children }: { children: ReactNode }) {
  const state = usePanelContractEditPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
