'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { useCustomerMyBookingsPage } from './useCustomerMyBookingsPage';

export function CustomerMyBookingsPageClient({ children }: { children: ReactNode }) {
  const state = useCustomerMyBookingsPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
