'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { useCustomerReschedulePage } from './useCustomerReschedulePage';

export function CustomerReschedulePageClient({ children }: { children: ReactNode }) {
  const state = useCustomerReschedulePage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
