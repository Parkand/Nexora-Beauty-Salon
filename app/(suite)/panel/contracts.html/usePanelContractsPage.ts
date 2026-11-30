'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"C-101سارا محمدیمیز ۰۳ثابتاجاره ماهانهفعال","status":"فعال"},{"text":"C-102نیلوفر رضاییلاین رنگترکیبی۲۰ میلیون + ۱۰٪فعال","status":"فعال"},{"text":"C-103مهتاب نوریلاین مژهدرصدی۳۰٪ سالن / ۷۰٪ متخصصسررسید نزدیک","status":"سررسید نزدیک"},{"text":"C-104آرمان راداتاق دامادیساعتیشیفت عصر شنبهفعال","status":"فعال"}];

export function usePanelContractsPage() {
  return useSuitePage(undefined, rows);
}
