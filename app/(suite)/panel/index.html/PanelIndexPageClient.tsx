'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelIndexPage } from './usePanelIndexPage';

export function PanelIndexPageClient({ children }: { children: ReactNode }) {
  const state = usePanelIndexPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
