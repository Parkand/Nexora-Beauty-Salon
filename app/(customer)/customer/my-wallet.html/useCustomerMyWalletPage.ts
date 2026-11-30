'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"هدیه تولداعتبار کیف پولتا ۳۰ آذرنمونه","status":"نمونه"},{"text":"جایزه معرفی دوستامتیاز۱۰۰ امتیازنمونه","status":"نمونه"},{"text":"مراقبت موپیشنهاد مکملپس از رنگپیشنهادی","status":"پیشنهادی"}];

export function useCustomerMyWalletPage() {
  return useSuitePage(undefined, rows);
}
