'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"لاین ناخن۸۲٪۷۸ میلیون ت۳۸ میلیون ت","status":"۳۸ میلیون ت"},{"text":"لاین رنگ۷۶٪۹۶ میلیون ت۳۶ میلیون ت","status":"۳۶ میلیون ت"},{"text":"اتاق پوست۶۴٪۴۴ میلیون ت۱۸ میلیون ت","status":"۱۸ میلیون ت"}];

export function usePanelReportDetailPage() {
  return useSuitePage(undefined, rows);
}
