'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"میانگین ارزش طول عمرمشتری۳٬۹۰۰٬۰۰۰ تفصلی","status":"فصلی"},{"text":"هزینه جذببازاریابی۲۲۰٬۰۰۰ تماهانه","status":"ماهانه"},{"text":"بازده کمپینبازاریابی۱٫۸ برابرماهانه","status":"ماهانه"},{"text":"مصرف موادانبار۴۲٬۰۰۰٬۰۰۰ تماهانه","status":"ماهانه"},{"text":"تاخیر شروععملیات۱۲ دقیقهماهانه","status":"ماهانه"}];

export function usePanelReportsPage() {
  return useSuitePage(undefined, rows);
}
