'use client';

import { useSuitePage } from '@/components/use-suite-page';
import { resourceRows as rows } from "./resources-data";

export function usePanelResourcesPage() {
  return useSuitePage(undefined, rows);
}
