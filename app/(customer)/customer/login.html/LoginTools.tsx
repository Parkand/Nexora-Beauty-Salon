'use client';

import { useAppearance, withQuery } from '@/components/appearance';
import styles from './login.module.css';

export function LoginTools() {
  const { manual, mode, toggle } = useAppearance();
  const nextTheme = mode === 'dark' ? 'روشن' : 'تیره';
  const home = withQuery('/', params => { if (manual) params.set('theme', manual); });
  return (
    <nav className={styles.tools} aria-label="خانه و تنظیم ظاهر">
      <a className={styles.back} href={home}><span aria-hidden="true">→</span> صفحهٔ اصلی</a>
      <button className={styles.theme} type="button" onClick={toggle} aria-label={`تغییر به تم ${nextTheme}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {mode === 'dark' ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></> : <path d="M20.8 13.7A8.8 8.8 0 0 1 10.3 3.2a9 9 0 1 0 10.5 10.5Z" />}
        </svg>
        تم {nextTheme}
      </button>
    </nav>
  );
}
