'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"I-221۷ آذرحضوریخدمت۱٬۸۰۰٬۰۰۰ تتسویه شد","status":"تسویه شد"},{"text":"I-222۷ آذرآنلاینبیعانه۵۰۰٬۰۰۰ تپرداخت شد","status":"پرداخت شد"},{"text":"I-223۷ آذرحضوریمحصول۶۲۰٬۰۰۰ تدر انتظار","status":"در انتظار"}];

export function usePanelPosPage() {
  return useSuitePage(undefined, rows);
}
