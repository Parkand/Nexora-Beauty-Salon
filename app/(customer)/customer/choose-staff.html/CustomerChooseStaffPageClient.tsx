'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { useCustomerChooseStaffPage } from './useCustomerChooseStaffPage';

export function CustomerChooseStaffPageClient({ children }: { children: ReactNode }) {
  const state = useCustomerChooseStaffPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
