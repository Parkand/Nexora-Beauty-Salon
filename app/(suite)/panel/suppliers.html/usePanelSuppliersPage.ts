'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"آرایشی آوینمواد رنگPO-016در راه","status":"در راه"},{"text":"تجهیزات مهردستگاه و ابزارPO-021در انتظار","status":"در انتظار"},{"text":"بهار آرامحصول فروشگاهیPO-012دریافت شد","status":"دریافت شد"}];

export function usePanelSuppliersPage() {
  return useSuitePage(undefined, rows);
}
