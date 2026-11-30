'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"GL-01واریز بیعانهبانکپیش‌دریافت۵۰۰٬۰۰۰ تثبت شد","status":"ثبت شد"},{"text":"GL-02ثبت اجارهدریافتنی مستأجردرآمد اجاره۲۰٬۰۰۰٬۰۰۰ تپیش‌نویس","status":"پیش‌نویس"},{"text":"GL-03پرداخت سهمپرداختنی متخصصبانک۵٬۶۰۰٬۰۰۰ تثبت شد","status":"ثبت شد"}];

export function usePanelAccountingPage() {
  return useSuitePage(undefined, rows);
}
