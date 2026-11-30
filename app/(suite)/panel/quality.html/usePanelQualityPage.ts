'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"Q-018تأخیر شروعمرکزیمدیر شعبه۲۴ ساعتدر حال پیگیری","status":"در حال پیگیری"},{"text":"Q-019درخواست ترمیمغربسرپرست ناخن۴۸ ساعتجدید","status":"جدید"},{"text":"Q-012رضایت پایین از انتظارمرکزیپذیرش—بسته شد","status":"بسته شد"}];

export function usePanelQualityPage() {
  return useSuitePage(undefined, rows);
}
