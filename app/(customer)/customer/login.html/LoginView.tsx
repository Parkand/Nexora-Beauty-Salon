import Link from 'next/link';
import { signIn } from '@/lib/nexora-actions';
import styles from './login.module.css';

export function LoginView({ error }: { error?: string }) {
  return (
    <main className={styles.page} dir="rtl">
      <div className={styles.card}>
        <section className={styles.content} aria-labelledby="login-heading">
          <Link className={styles.back} href="/">
            <span aria-hidden="true">→</span> صفحهٔ اصلی
          </Link>
          <header className={styles.heading}>
            <p className="eyebrow">حساب کاربری نکسورا</p>
            <h1 id="login-heading">به نکسورا خوش آمدید</h1>
            <p>برای ورود به حساب خود، نام کاربری و رمز عبورتان را وارد کنید.</p>
          </header>
          {error && (
            <p className={styles.alert} role="alert">
              {error === 'unavailable'
                ? 'سرویس ورود موقتاً در دسترس نیست. کمی بعد دوباره تلاش کنید یا با مدیر سامانه تماس بگیرید.'
                : error === 'throttled'
                  ? 'تعداد تلاش‌های ورود از حد مجاز گذشته است. چند دقیقه صبر کنید و دوباره تلاش کنید.'
                  : 'نام کاربری یا رمز عبور درست نیست. لطفاً دوباره بررسی کنید.'}
            </p>
          )}
          <form className={styles.form} action={signIn}>
            <label className="field" htmlFor="nexora-login-username">
              <span>نام کاربری</span>
              <input id="nexora-login-username" name="username" required minLength={3} maxLength={64}
                dir="ltr" autoComplete="username" autoCapitalize="none" spellCheck={false} />
            </label>
            <label className="field" htmlFor="nexora-login-password">
              <span>رمز عبور</span>
              <input id="nexora-login-password" name="password" type="password" required minLength={12}
                maxLength={256} dir="ltr" autoComplete="current-password" />
            </label>
            <button className="btn primary" type="submit">
              ورود به حساب <span aria-hidden="true">←</span>
            </button>
          </form>
          <p className={styles.help}>اگر حساب ندارید، از مدیر سالن بخواهید برایتان حساب بسازد.</p>
        </section>
        <div className={styles.brandPanel}>
          <svg className={styles.flower} viewBox="0 0 240 240" fill="none" aria-hidden="true" focusable="false">
            <circle cx="120" cy="120" r="107" stroke="currentColor" strokeOpacity=".28" />
            <circle cx="120" cy="120" r="97" stroke="currentColor" strokeOpacity=".22" strokeDasharray="1 6" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => (
              <path key={angle} transform={`rotate(${angle} 120 120)`} stroke="currentColor"
                d="M120 120C90 102 89 66 120 41C151 66 150 102 120 120ZM120 107C109 93 109 78 120 64" />
            ))}
            <path fill="currentColor" d="M120 109Q122 118 131 120Q122 122 120 131Q118 122 109 120Q118 118 120 109Z" />
          </svg>
          <p className={styles.wordmark} dir="ltr" lang="en">NEXORA <span>BEAUTY STUDIO</span></p>
          <p className={styles.tagline}>مراقبت از خود، به سبک شما</p>
        </div>
      </div>
    </main>
  );
}
