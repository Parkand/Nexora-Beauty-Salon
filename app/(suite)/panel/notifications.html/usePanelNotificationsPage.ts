'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"تأیید رزروپیامکپس از تأییدفعال","status":"فعال"},{"text":"یادآوری مراجعهاعلان۲۴ ساعت قبلفعال","status":"فعال"},{"text":"سررسید اجارهپیامکسه روز ماندهفعال","status":"فعال"},{"text":"پیگیری رضایتاعلانپس از تکمیلپیش‌نویس","status":"پیش‌نویس"}];

export function usePanelNotificationsPage() {
  return useSuitePage(undefined, rows);
}
