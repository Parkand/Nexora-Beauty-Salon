'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelSettingsPage } from './usePanelSettingsPage';

export function PanelSettingsPageClient({ children }: { children: ReactNode }) {
  const state = usePanelSettingsPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
