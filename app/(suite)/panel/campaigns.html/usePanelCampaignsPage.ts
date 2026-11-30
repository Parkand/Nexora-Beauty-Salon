'use client';

import { useSuitePage } from '@/components/use-suite-page';

const rows = [{"text":"روزهای کم‌تقاضامشتری فعالپیامکبازهٔ صبح سه‌شنبهفعال","status":"فعال"},{"text":"معرفی دوستمعرفکد دعوتاولین خریدفعال","status":"فعال"},{"text":"بازگشت دوبارهغیرفعالاعلان اپپس از ۹۰ روزپیش‌نویس","status":"پیش‌نویس"}];

export function usePanelCampaignsPage() {
  return useSuitePage(undefined, rows);
}
