'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { useCustomerChooseBranchPage } from './useCustomerChooseBranchPage';

export function CustomerChooseBranchPageClient({ children }: { children: ReactNode }) {
  const state = useCustomerChooseBranchPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
