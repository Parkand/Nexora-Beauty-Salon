'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { useCustomerProfilePage } from './useCustomerProfilePage';

export function CustomerProfilePageClient({ children }: { children: ReactNode }) {
  const state = useCustomerProfilePage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
