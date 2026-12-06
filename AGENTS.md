# مرجع اجرای محلی نکسورا

- از ریشهٔ پروژه در PowerShell اجرا کنید. برای اولین اجرا یا پس از تغییر کد و تصاویر، دستور `.\scripts\Start-NexoraLogin.ps1 -Build` را بزنید. برای اجرای مجدد همان نسخه، `.\scripts\Start-NexoraLogin.ps1` کافی است.
- نشانی سایت `http://127.0.0.1:3195` است. همین میزبان و پورت را برای ورود به کار ببرید؛ اجرای پیش‌فرض روی پورت ۳۰۰۰ باعث خطای `Unexpected origin` می‌شود.
- PostgreSQL باید در دسترس باشد. اسکریپت رمز کاربر پایگاه دادهٔ `nexora_beauty_app` را تعاملی می‌گیرد و اتصال به `nexora_beauty_salon` را پیش از اجرا بررسی می‌کند. پورت پیش‌فرض پایگاه داده `5432` است؛ با `-PgPort` قابل تغییر است.
- تنها صفحهٔ اصلی `/customer/index.html` است. مسیرهای `/`، `/reference-ui` و `/reference-ui/index.html` به آن هدایت می‌شوند. ورود مشتری در `/customer/login.html` و ورود مدیریت در `/panel/service-login.html` است.

منابع این راهنما: [اسکریپت اجرا](scripts/Start-NexoraLogin.ps1)، [تنظیمات مسیرها](next.config.ts) و [بررسی مبدأ ورود پنل](lib/service-config.ts). هنگام تغییر تنظیمات، این راهنما را هم به‌روز کنید.

## نصاب‌های صفحهٔ اصلی مشتری

- پیش از نوشتن یا اجرای نصاب، گروه «شروع رزرو آنلاین» و «مشاوره» را در `app/(customer)/customer/index.html/page.tsx` بررسی کنید. این صفحه لینک‌ها را با `<SuiteNode tag="a" kind="link" attrs={{...}}>` هم می‌سازد؛ در این حالت `href` و `className` داخل `attrs` هستند. جست‌وجو را به تگ `<a>` یا متن خام JSX محدود نکنید.
- پیش از نوشتن فایل، دقیقاً یک گروه منطبق پیدا کنید. اگر تعداد صفر یا بیشتر از یک بود، یا لینک‌های ورود ناقص یا متعارض بودند، فایل را تغییر ندهید؛ تشخیص نصاب را با ساختار فعلی صفحه تطبیق دهید.
- نصاب را پیش از تحویل روی یک کپی از JSX واقعی صفحه امتحان کنید: اجرای اول باید هر لینک ورود را دقیقاً یک بار در همان گروه قرار دهد و اجرای دوم نباید فایل را تغییر دهد. آزمونی که فقط تگ سادهٔ `<a>` دارد کافی نیست.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
