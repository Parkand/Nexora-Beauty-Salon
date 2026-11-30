'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { useCustomerChooseTimePage } from './useCustomerChooseTimePage';

export function CustomerChooseTimePageClient({ children }: { children: ReactNode }) {
  const state = useCustomerChooseTimePage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
