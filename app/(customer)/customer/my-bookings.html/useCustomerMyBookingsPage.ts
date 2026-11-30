'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"NX-1042رنگ و بالیاژمرکزیشنبه ۱۰:۳۰تأیید شده","status":"تأیید شده"},{"text":"NX-0982ترمیم ناخنمرکزی۲۴ آبانتکمیل شد","status":"تکمیل شد"}];

export function useCustomerMyBookingsPage() {
  return useSuitePage(undefined, rows);
}
