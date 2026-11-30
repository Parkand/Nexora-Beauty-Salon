'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelCustomerEditPage } from './usePanelCustomerEditPage';

export function PanelCustomerEditPageClient({ children }: { children: ReactNode }) {
  const state = usePanelCustomerEditPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
