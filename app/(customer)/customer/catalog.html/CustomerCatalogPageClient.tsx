'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { useCustomerCatalogPage } from './useCustomerCatalogPage';

export function CustomerCatalogPageClient({ children }: { children: ReactNode }) {
  const state = useCustomerCatalogPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
