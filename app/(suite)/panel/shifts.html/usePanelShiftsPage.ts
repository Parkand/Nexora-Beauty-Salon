'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"نیلوفر رضاییمرکزی۱۰:۰۰۱۸:۰۰۱۳:۰۰–۱۳:۳۰حاضر","status":"حاضر"},{"text":"سارا محمدیمرکزی۰۹:۳۰۱۶:۳۰۱۲:۳۰–۱۳:۰۰حاضر","status":"حاضر"},{"text":"مهسا کریمیغرب———مرخصی","status":"مرخصی"}];

export function usePanelShiftsPage() {
  return useSuitePage(undefined, rows);
}
