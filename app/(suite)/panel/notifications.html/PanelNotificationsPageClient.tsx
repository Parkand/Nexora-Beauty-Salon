'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelNotificationsPage } from './usePanelNotificationsPage';

export function PanelNotificationsPageClient({ children }: { children: ReactNode }) {
  const state = usePanelNotificationsPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
