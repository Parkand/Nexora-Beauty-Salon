'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"VIPسطح طلایی و VIP۱۴فعال","status":"فعال"},{"text":"غیرفعال۹۰ روز بدون خدمت۲۲فعال","status":"فعال"},{"text":"حساس به تخفیفاستفاده از کوپن در دو رزرو۱۷آزمایشی","status":"آزمایشی"},{"text":"مشتری معرفی‌کنندهحداقل یک معرفی موفق۸فعال","status":"فعال"}];

export function usePanelSegmentsPage() {
  return useSuitePage(undefined, rows);
}
