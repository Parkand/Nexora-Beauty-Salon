'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { useCustomerLoginPage } from './useCustomerLoginPage';

export function CustomerLoginPageClient({ children }: { children: ReactNode }) {
  const state = useCustomerLoginPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
