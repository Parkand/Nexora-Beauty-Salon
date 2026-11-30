'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"رزرویادآوری مراجعه به شعبه مرکزیامروزجدید","status":"جدید"},{"text":"باشگاهاعتبار هدیه تولددیروزخوانده شده","status":"خوانده شده"},{"text":"خدمتیادآوری زمان ترمیمهفته قبلخوانده شده","status":"خوانده شده"}];

export function useCustomerAlertsPage() {
  return useSuitePage(undefined, rows);
}
