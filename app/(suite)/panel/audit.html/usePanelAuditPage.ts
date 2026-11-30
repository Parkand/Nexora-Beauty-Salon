'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"۱۰:۲۲حسابدار مرکزیپیش‌نویس تسویهST-032ثبت نمونه","status":"ثبت نمونه"},{"text":"۱۰:۴۳پذیرشتغییر ساعتNX-1042ثبت نمونه","status":"ثبت نمونه"},{"text":"۱۱:۰۰مدیر شعبهتغییر دسترسینقش منشینیازمند بازبینی","status":"نیازمند بازبینی"}];

export function usePanelAuditPage() {
  return useSuitePage(undefined, rows);
}
