'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { useCustomerMyOrdersPage } from './useCustomerMyOrdersPage';

export function CustomerMyOrdersPageClient({ children }: { children: ReactNode }) {
  const state = useCustomerMyOrdersPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
