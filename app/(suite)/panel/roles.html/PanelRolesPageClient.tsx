'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelRolesPage } from './usePanelRolesPage';

export function PanelRolesPageClient({ children }: { children: ReactNode }) {
  const state = usePanelRolesPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
