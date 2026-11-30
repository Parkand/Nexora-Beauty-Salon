'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelCampaignsPage } from './usePanelCampaignsPage';

export function PanelCampaignsPageClient({ children }: { children: ReactNode }) {
  const state = usePanelCampaignsPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
