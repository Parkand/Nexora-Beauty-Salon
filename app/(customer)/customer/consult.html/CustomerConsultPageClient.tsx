'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { useCustomerConsultPage } from './useCustomerConsultPage';

export function CustomerConsultPageClient({ children }: { children: ReactNode }) {
  const state = useCustomerConsultPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
