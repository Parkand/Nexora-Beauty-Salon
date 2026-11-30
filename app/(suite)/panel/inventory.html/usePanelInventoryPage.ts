'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"P-010رنگ پایه ۷۸۰۰گرمB-121فعال","status":"فعال"},{"text":"P-014لاک ژل نود۶عددB-144کم‌موجود","status":"کم‌موجود"},{"text":"P-023ماسک مراقبتی۱۲۰۰گرمB-148نزدیک انقضا","status":"نزدیک انقضا"}];

export function usePanelInventoryPage() {
  return useSuitePage(undefined, rows);
}
