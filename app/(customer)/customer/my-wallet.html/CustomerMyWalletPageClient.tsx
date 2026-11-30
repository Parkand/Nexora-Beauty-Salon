'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { useCustomerMyWalletPage } from './useCustomerMyWalletPage';

export function CustomerMyWalletPageClient({ children }: { children: ReactNode }) {
  const state = useCustomerMyWalletPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
