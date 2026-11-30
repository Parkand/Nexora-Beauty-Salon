'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { useCustomerBookingDonePage } from './useCustomerBookingDonePage';

export function CustomerBookingDonePageClient({ children }: { children: ReactNode }) {
  const state = useCustomerBookingDonePage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
