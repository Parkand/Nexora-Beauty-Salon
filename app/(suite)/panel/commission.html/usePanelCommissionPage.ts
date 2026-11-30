'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"مژهخدمات لاین مژهخالص بعد تخفیف۷۰٪ متخصصفعال","status":"فعال"},{"text":"معرف مشتریاولین خریدخالص فروش۵٪ معرففعال","status":"فعال"},{"text":"فروش محصولفروش حضوریبدون مالیاتپلکانیبازبینی","status":"بازبینی"}];

export function usePanelCommissionPage() {
  return useSuitePage(undefined, rows);
}
