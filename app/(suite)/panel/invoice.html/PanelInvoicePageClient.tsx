'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelInvoicePage } from './usePanelInvoicePage';

export function PanelInvoicePageClient({ children }: { children: ReactNode }) {
  const state = usePanelInvoicePage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
