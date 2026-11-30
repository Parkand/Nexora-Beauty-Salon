'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"طلاییسطح وفاداریاز ۱٬۰۰۰ امتیازفعال","status":"فعال"},{"text":"اعتبار تولدکوپن۱۵۰٬۰۰۰ تفعال","status":"فعال"},{"text":"کارت هدیهکیف پول۵۰۰٬۰۰۰ تنمونه","status":"نمونه"},{"text":"امتیاز خریدقاعدهبه ازای هر ۱۰۰ هزار تومانپیش‌نویس","status":"پیش‌نویس"}];

export function usePanelLoyaltyPage() {
  return useSuitePage(undefined, rows);
}
