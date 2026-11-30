'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { useCustomerIndexPage } from './useCustomerIndexPage';

export function CustomerIndexPageClient({ children }: { children: ReactNode }) {
  const state = useCustomerIndexPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
