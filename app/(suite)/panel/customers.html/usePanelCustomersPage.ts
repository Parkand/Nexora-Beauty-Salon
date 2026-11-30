'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"CU-047آیدا نادریفردیمعرفطلاییفعال","status":"فعال"},{"text":"CU-112رها پارسافردیوبنقره‌ایفعال","status":"فعال"},{"text":"CU-142گروه ونوسسازمانیقرارداد گروهیسازمانیپیگیری","status":"پیگیری"}];

export function usePanelCustomersPage() {
  return useSuitePage(undefined, rows);
}
