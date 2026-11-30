'use client';

import type { ReactNode } from 'react';
import { SuiteProvider } from '@/components/suite';
import { usePanelPosPage } from './usePanelPosPage';

export function PanelPosPageClient({ children }: { children: ReactNode }) {
  const state = usePanelPosPage();
  return <SuiteProvider state={state}>{children}</SuiteProvider>;
}
