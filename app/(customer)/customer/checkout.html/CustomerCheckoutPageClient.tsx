'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { useCustomerCheckoutPage } from './useCustomerCheckoutPage';

export function CustomerCheckoutPageClient({ children }: { children: ReactNode }) {
  const state = useCustomerCheckoutPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
