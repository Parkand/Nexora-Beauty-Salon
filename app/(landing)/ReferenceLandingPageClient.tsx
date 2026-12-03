'use client';

import type { ReactNode } from 'react';
import { ReferenceProvider } from '@/components/reference';
import { useReferenceLandingPage } from './useReferenceLandingPage';

export function ReferenceLandingPageClient({ children }: { children: ReactNode }) {
  const state = useReferenceLandingPage();
  return <ReferenceProvider state={state}>{children}</ReferenceProvider>;
}
