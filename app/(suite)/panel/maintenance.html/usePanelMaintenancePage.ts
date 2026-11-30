'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"M-014دستگاه بخورخرابیشنبه ۱۰–۱۴در تعمیر","status":"در تعمیر"},{"text":"M-015صندلی شماره ۲سرویس دوره‌ایدوشنبه ۸–۹برنامه‌ریزی شده","status":"برنامه‌ریزی شده"}];

export function usePanelMaintenancePage() {
  return useSuitePage(undefined, rows);
}
