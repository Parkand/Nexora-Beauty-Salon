'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"I-222بیعانه رزرو۷ آذر۵۰۰٬۰۰۰ تنمونه","status":"نمونه"},{"text":"I-183محصول مراقبت مو۲۴ آبان۶۲۰٬۰۰۰ تتحویل شد","status":"تحویل شد"}];

export function useCustomerMyOrdersPage() {
  return useSuitePage(undefined, rows);
}
