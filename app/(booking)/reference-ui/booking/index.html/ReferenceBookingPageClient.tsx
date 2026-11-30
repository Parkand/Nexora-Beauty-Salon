'use client';

import type { ReactNode } from 'react';
import { ReferenceProvider } from '@/components/reference';
import { useReferenceBookingPage } from './useReferenceBookingPage';

export function ReferenceBookingPageClient({ children }: { children: ReactNode }) {
  const state = useReferenceBookingPage();
  return <ReferenceProvider state={state}>{children}</ReferenceProvider>;
}
