'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { useCustomerFeedbackPage } from './useCustomerFeedbackPage';

export function CustomerFeedbackPageClient({ children }: { children: ReactNode }) {
  const state = useCustomerFeedbackPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
