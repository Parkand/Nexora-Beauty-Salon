'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelServiceEditPage } from './usePanelServiceEditPage';

export function PanelServiceEditPageClient({ children }: { children: ReactNode }) {
  const state = usePanelServiceEditPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
