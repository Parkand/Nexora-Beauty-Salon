'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"ST-032نیلوفر رضاییاجاره + سهم فروش۲۲٬۴۰۰٬۰۰۰ تآبان ۱۴۰۵آماده بازبینی","status":"آماده بازبینی"},{"text":"ST-033سارا محمدیاجاره ثابت۱۲٬۰۰۰٬۰۰۰ تآبان ۱۴۰۵سررسید","status":"سررسید"},{"text":"ST-034مهتاب نوریپورسانت۵٬۶۰۰٬۰۰۰ تهفتهٔ پایانیپرداخت شد","status":"پرداخت شد"}];

export function usePanelSettlementsPage() {
  return useSuitePage(undefined, rows);
}
