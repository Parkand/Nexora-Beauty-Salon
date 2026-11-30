'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { useCustomerAlertsPage } from './useCustomerAlertsPage';

export function CustomerAlertsPageClient({ children }: { children: ReactNode }) {
  const state = useCustomerAlertsPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
