'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelServicesPage } from './usePanelServicesPage';

export function PanelServicesPageClient({ children }: { children: ReactNode }) {
  const state = usePanelServicesPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
