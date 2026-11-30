'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"NX-1042آیدا نادریرنگ و بالیاژنیلوفر رضاییشنبه ۱۰:۳۰تأیید شده","status":"تأیید شده"},{"text":"NX-1043رها پارساترمیم ناخنسارا محمدیشنبه ۱۱:۲۰بیعانه پرداخت شد","status":"بیعانه پرداخت شد"},{"text":"NX-1044بردیا مرادیپیرایش دامادیآرمان رادشنبه ۱۷:۰۰در انتظار تأیید","status":"در انتظار تأیید"}];

export function usePanelAppointmentsPage() {
  return useSuitePage(undefined, rows);
}
