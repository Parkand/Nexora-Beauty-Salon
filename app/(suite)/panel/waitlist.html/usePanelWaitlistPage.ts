'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"فرناز یوسفیمراقبت پوستصبح شنبهVIPدر انتظار","status":"در انتظار"},{"text":"هستی علیزادهکاشت ناخنعصر دوشنبهعادیپیشنهاد ارسال شد","status":"پیشنهاد ارسال شد"}];

export function usePanelWaitlistPage() {
  return useSuitePage(undefined, rows);
}
