import { signIn } from '@/lib/nexora-actions';
import { LoginTools } from './LoginTools';
import styles from './login.module.css';

export function LoginView({ error }: { error?: string }) {
  return (
    <main className={styles.page} dir="rtl">
      <div className={styles.card}>
        <section className={styles.content} aria-labelledby="login-heading">
          <LoginTools />
          <header className={styles.heading}>
            <p className={styles.eyebrow}><span aria-hidden="true" /> حساب کاربری نکسورا</p>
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
          <div className={styles.brandCopy}>
            <svg className={styles.mark} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 33V8q0-3 3-3h1l22 25V10q0-5 5-5v27q0 3-3 3h-1L10 11v17q0 5-5 5Zm12-24 10 11" />
            </svg>
            <p className={styles.wordmark} dir="ltr" lang="en">NEXORA <span>BEAUTY SALON</span></p>
          </div>
        </div>
      </div>
    </main>
  );
}
