'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelCampaignEditPage } from './usePanelCampaignEditPage';

export function PanelCampaignEditPageClient({ children }: { children: ReactNode }) {
  const state = usePanelCampaignEditPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
