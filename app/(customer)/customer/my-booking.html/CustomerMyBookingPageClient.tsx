'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { useCustomerMyBookingPage } from './useCustomerMyBookingPage';

export function CustomerMyBookingPageClient({ children }: { children: ReactNode }) {
  const state = useCustomerMyBookingPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
