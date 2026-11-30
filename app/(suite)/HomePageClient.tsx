'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { useHomePage } from './useHomePage';

export function HomePageClient({ children }: { children: ReactNode }) {
  const state = useHomePage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
