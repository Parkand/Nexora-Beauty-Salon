'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelPoliciesPage } from './usePanelPoliciesPage';

export function PanelPoliciesPageClient({ children }: { children: ReactNode }) {
  const state = usePanelPoliciesPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
