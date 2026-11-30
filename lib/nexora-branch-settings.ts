export const branchSettingsPath = '/panel/settings.html';
export const settingsPermission = 'nexora.branch_settings.manage';

export function parseMinutes(value: string): number | null {
  const normalized = value.replace(/[۰-۹]/g, digit => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, digit => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));
  if (!/^\d{1,10}$/.test(normalized)) return null;
  const minutes = Number(normalized);
  return minutes <= 2147483647 ? minutes : null;
}

export function parseLocale(value: string): string | null {
  if (!/^[a-zA-Z0-9-]{2,35}$/.test(value)) return null;
  try { return Intl.getCanonicalLocales(value)[0] ?? null; }
  catch { return null; }
}
