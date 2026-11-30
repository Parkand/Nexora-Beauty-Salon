import { PanelResourcesPageClient } from "./PanelResourcesPageClient";
import { SuiteNode } from "@/components/suite";
import type { Metadata } from "next";
import { ResourceFilters } from "./ResourceFilters";
import { ResourcesTable } from "./ResourcesTable";
export const metadata: Metadata = {"title":"منابع، صندلی و تجهیزات | نکسورا"};
export default function Page() {
  return (
    <PanelResourcesPageClient>
<a href={"#main"} className={"skip btn"}>{"رفتن به محتوای اصلی"}</a>
<header className={"top"}>
<div className={"topinner"}>
<div className={"actions"}>
<details className={"menu"}>
<summary className={"btn"} aria-label={"منوی صفحه‌ها"}>
<span className={"glyph"} aria-hidden={"true"}>
<svg viewBox={"0 0 24 24"}>
<path d={"M4 6h16M4 12h16M4 18h16"}>
</path>
</svg>
</span>
</summary>
<nav className={"pop"} aria-label={"منوی موبایل"}>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/customer/index.html","className":"navlink"}}>{"وب‌اپ مشتری"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/index.html","className":"navlink"}}>{"فهرست کل صفحه‌ها"}</SuiteNode>
<details>
<summary>{"عملیات"}</summary>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/index.html","className":"navlink"}}>{"داشبورد مدیریت"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/calendar.html","className":"navlink"}}>{"تقویم نوبت‌دهی"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/appointments.html","className":"navlink"}}>{"فهرست رزروها"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/appointment-new.html","className":"navlink"}}>{"ثبت نوبت توسط پذیرش"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/appointment.html","className":"navlink"}}>{"جزئیات نوبت NX-1042"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/waitlist.html","className":"navlink"}}>{"لیست انتظار و جابه‌جایی"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/service-run.html","className":"navlink"}}>{"پذیرش و اجرای خدمت"}</SuiteNode>
</details>
<details open={true}>
<summary>{"کاتالوگ و منابع"}</summary>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/services.html","className":"navlink"}}>{"کاتالوگ خدمات"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/service-edit.html","className":"navlink"}}>{"تعریف خدمت و قیمت‌گذاری"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/service-stages.html","className":"navlink"}}>{"مراحل خدمت و مواد استاندارد"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/resources.html","className":"navlink","aria-current":"page"}}>{"منابع، صندلی و تجهیزات"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/floor.html","className":"navlink"}}>{"نقشهٔ سالن و لاین‌ها"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/maintenance.html","className":"navlink"}}>{"خرابی و سرویس تجهیزات"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/branches.html","className":"navlink"}}>{"شعب و تنظیم ظرفیت"}</SuiteNode>
</details>
<details>
<summary>{"تیم و قراردادها"}</summary>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/staff.html","className":"navlink"}}>{"پرسنل و متخصصان"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/staff-profile.html","className":"navlink"}}>{"پروندهٔ متخصص"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/shifts.html","className":"navlink"}}>{"شیفت، حضور و مرخصی"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/contracts.html","className":"navlink"}}>{"قراردادهای صندلی و لاین"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/contract-edit.html","className":"navlink"}}>{"تعریف اجاره و قواعد قرارداد"}</SuiteNode>
</details>
<details>
<summary>{"مالی"}</summary>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/commission.html","className":"navlink"}}>{"قواعد پورسانت"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/settlements.html","className":"navlink"}}>{"تسویه، اجاره و بدهی‌ها"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/settlement.html","className":"navlink"}}>{"فیش تسویهٔ ST-032"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/pos.html","className":"navlink"}}>{"صندوق و فروش"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/invoice.html","className":"navlink"}}>{"فاکتور، تخفیف و چندپرداختی"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/cash-close.html","className":"navlink"}}>{"پرداخت، بازپرداخت و بستن صندوق"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/accounting.html","className":"navlink"}}>{"دفتر مالی و سند حسابداری"}</SuiteNode>
</details>
<details>
<summary>{"رابطه با مشتری"}</summary>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/customers.html","className":"navlink"}}>{"مدیریت مشتریان"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/customer.html","className":"navlink"}}>{"پروندهٔ مشتری"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/customer-edit.html","className":"navlink"}}>{"پروفایل، رضایت و ترجیحات"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/crm.html","className":"navlink"}}>{"CRM و پیگیری مشتری"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/segments.html","className":"navlink"}}>{"سگمنت و چرخهٔ عمر مشتری"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/loyalty.html","className":"navlink"}}>{"باشگاه مشتریان و کیف پول"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/quality.html","className":"navlink"}}>{"کیفیت، رضایت و شکایت"}</SuiteNode>
</details>
<details>
<summary>{"رشد و انبار"}</summary>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/campaigns.html","className":"navlink"}}>{"بازاریابی و کمپین‌ها"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/campaign-edit.html","className":"navlink"}}>{"طراحی کمپین و آزمون A/B"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/inventory.html","className":"navlink"}}>{"انبار و مواد مصرفی"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/stock-move.html","className":"navlink"}}>{"ثبت خرید، مصرف، ضایعات و انتقال"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/suppliers.html","className":"navlink"}}>{"تأمین‌کنندگان و خرید"}</SuiteNode>
</details>
<details>
<summary>{"تحلیل و تنظیمات"}</summary>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/reports.html","className":"navlink"}}>{"گزارش‌ها و سودآوری"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/report-detail.html","className":"navlink"}}>{"گزارش بهره‌وری صندلی و لاین"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/notifications.html","className":"navlink"}}>{"اعلان‌ها و قالب پیام"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/roles.html","className":"navlink"}}>{"نقش‌ها و محدودهٔ دسترسی"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/audit.html","className":"navlink"}}>{"ممیزی تغییرات و امنیت"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/policies.html","className":"navlink"}}>{"سیاست‌های رزرو و لاین آقایان"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/settings.html","className":"navlink"}}>{"پیکربندی و یکپارچه‌سازی‌ها"}</SuiteNode>
</details>
</nav>
</details>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/index.html","className":"brand","aria-label":"نکسورا؛ فهرست صفحه‌ها"}}>
<span className={"glyph"} aria-hidden={"true"}>
<svg viewBox={"0 0 24 24"}>
<path d={"M12 2c1 5 4 8 10 10-6 1-9 4-10 10C11 16 8 13 2 12 8 10 11 7 12 2Z M12 7v10m-5-5h10"}>
</path>
</svg>
</span>
<span>{"NEXORA"}<small>{"BEAUTY STUDIO"}</small>
</span>
</SuiteNode>
</div>
<nav className={"topnav"} aria-label={"منوی اصلی"}>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/index.html"}}>{"داشبورد"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/calendar.html"}}>{"تقویم"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/reports.html"}}>{"گزارش‌ها"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/customer/index.html"}}>{"وب‌اپ مشتری"}</SuiteNode>
</nav>
<SuiteNode tag="button" kind="theme" attrs={{"className":"btn","type":"button","data-toggle-theme":"","aria-pressed":"false","aria-label":"تغییر تم"}}>
<span className={"glyph"} aria-hidden={"true"}>
<svg viewBox={"0 0 24 24"}>
<path d={"M20.9 13.4A9 9 0 0 1 10.6 3a9 9 0 1 0 10.3 10.4Z"}>
</path>
</svg>
</span>
<SuiteNode tag="span" kind="theme-word" attrs={{"className":"theme-word"}}>{"تغییر تم"}</SuiteNode>
</SuiteNode>
</div>
</header>
<div className={"shell"}>
<aside className={"side"}>
<div className={"sidehead"}>
<strong>{"میز کار سالن"}</strong>
<span className={"glyph"} aria-hidden={"true"}>
<svg viewBox={"0 0 24 24"}>
<path d={"M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"}>
</path>
</svg>
</span>
</div>
<nav aria-label={"بخش‌های پنل"}>
<details>
<summary>{"عملیات"}</summary>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/index.html","className":"navlink"}}>{"داشبورد مدیریت"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/calendar.html","className":"navlink"}}>{"تقویم نوبت‌دهی"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/appointments.html","className":"navlink"}}>{"فهرست رزروها"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/appointment-new.html","className":"navlink"}}>{"ثبت نوبت توسط پذیرش"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/appointment.html","className":"navlink"}}>{"جزئیات نوبت NX-1042"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/waitlist.html","className":"navlink"}}>{"لیست انتظار و جابه‌جایی"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/service-run.html","className":"navlink"}}>{"پذیرش و اجرای خدمت"}</SuiteNode>
</details>
<details open={true}>
<summary>{"کاتالوگ و منابع"}</summary>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/services.html","className":"navlink"}}>{"کاتالوگ خدمات"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/service-edit.html","className":"navlink"}}>{"تعریف خدمت و قیمت‌گذاری"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/service-stages.html","className":"navlink"}}>{"مراحل خدمت و مواد استاندارد"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/resources.html","className":"navlink","aria-current":"page"}}>{"منابع، صندلی و تجهیزات"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/floor.html","className":"navlink"}}>{"نقشهٔ سالن و لاین‌ها"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/maintenance.html","className":"navlink"}}>{"خرابی و سرویس تجهیزات"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/branches.html","className":"navlink"}}>{"شعب و تنظیم ظرفیت"}</SuiteNode>
</details>
<details>
<summary>{"تیم و قراردادها"}</summary>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/staff.html","className":"navlink"}}>{"پرسنل و متخصصان"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/staff-profile.html","className":"navlink"}}>{"پروندهٔ متخصص"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/shifts.html","className":"navlink"}}>{"شیفت، حضور و مرخصی"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/contracts.html","className":"navlink"}}>{"قراردادهای صندلی و لاین"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/contract-edit.html","className":"navlink"}}>{"تعریف اجاره و قواعد قرارداد"}</SuiteNode>
</details>
<details>
<summary>{"مالی"}</summary>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/commission.html","className":"navlink"}}>{"قواعد پورسانت"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/settlements.html","className":"navlink"}}>{"تسویه، اجاره و بدهی‌ها"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/settlement.html","className":"navlink"}}>{"فیش تسویهٔ ST-032"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/pos.html","className":"navlink"}}>{"صندوق و فروش"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/invoice.html","className":"navlink"}}>{"فاکتور، تخفیف و چندپرداختی"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/cash-close.html","className":"navlink"}}>{"پرداخت، بازپرداخت و بستن صندوق"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/accounting.html","className":"navlink"}}>{"دفتر مالی و سند حسابداری"}</SuiteNode>
</details>
<details>
<summary>{"رابطه با مشتری"}</summary>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/customers.html","className":"navlink"}}>{"مدیریت مشتریان"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/customer.html","className":"navlink"}}>{"پروندهٔ مشتری"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/customer-edit.html","className":"navlink"}}>{"پروفایل، رضایت و ترجیحات"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/crm.html","className":"navlink"}}>{"CRM و پیگیری مشتری"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/segments.html","className":"navlink"}}>{"سگمنت و چرخهٔ عمر مشتری"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/loyalty.html","className":"navlink"}}>{"باشگاه مشتریان و کیف پول"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/quality.html","className":"navlink"}}>{"کیفیت، رضایت و شکایت"}</SuiteNode>
</details>
<details>
<summary>{"رشد و انبار"}</summary>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/campaigns.html","className":"navlink"}}>{"بازاریابی و کمپین‌ها"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/campaign-edit.html","className":"navlink"}}>{"طراحی کمپین و آزمون A/B"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/inventory.html","className":"navlink"}}>{"انبار و مواد مصرفی"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/stock-move.html","className":"navlink"}}>{"ثبت خرید، مصرف، ضایعات و انتقال"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/suppliers.html","className":"navlink"}}>{"تأمین‌کنندگان و خرید"}</SuiteNode>
</details>
<details>
<summary>{"تحلیل و تنظیمات"}</summary>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/reports.html","className":"navlink"}}>{"گزارش‌ها و سودآوری"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/report-detail.html","className":"navlink"}}>{"گزارش بهره‌وری صندلی و لاین"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/notifications.html","className":"navlink"}}>{"اعلان‌ها و قالب پیام"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/roles.html","className":"navlink"}}>{"نقش‌ها و محدودهٔ دسترسی"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/audit.html","className":"navlink"}}>{"ممیزی تغییرات و امنیت"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/policies.html","className":"navlink"}}>{"سیاست‌های رزرو و لاین آقایان"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/settings.html","className":"navlink"}}>{"پیکربندی و یکپارچه‌سازی‌ها"}</SuiteNode>
</details>
</nav>
</aside>
<main id={"main"} className={"main"}>
<section className={"intro"}>
<div className={"intro-copy"}>
<div className={"crumb"}>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/index.html"}}>{"نکسورا"}</SuiteNode>{" / کاتالوگ و منابع"}</div>
<p className={"eyebrow"}>{"میز کار نکسورا · شعبهٔ مرکزی"}</p>
<h1>{"منابع، صندلی و تجهیزات"}</h1>
<p className={"lede"}>{"فعالیت صندلی‌ها، اتاق‌ها و رزرو مستقل تجهیزات را کنار هم ببینید."}</p>
</div>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/panel/floor.html","className":"btn primary"}}>{"نقشه سالن"}<span className={"glyph"} aria-hidden={"true"}>
<svg viewBox={"0 0 24 24"}>
<path d={"M19 12H5m6-6-6 6 6 6"}>
</path>
</svg>
</span>
</SuiteNode>
</section>
<div className={"stats"}>
<article className={"stat"}>
<div className={"sub"}>{"منابع فعال"}</div>
<strong>{"۱۴"}</strong>
<div className={"sub"}>{"در شعبهٔ مرکزی"}</div>
</article>
<article className={"stat"}>
<div className={"sub"}>{"خارج از سرویس"}</div>
<strong>{"۱"}</strong>
<div className={"sub"}>{"برای تعمیر"}</div>
</article>
</div>
<section className={"box"}>
<div className={"boxhead"}>
<h2>{"سوابق نمونه"}</h2>
<SuiteNode tag="span" kind="count" attrs={{"className":"pill","data-count":"","aria-live":"polite"}} />
</div>
<ResourceFilters />
<ResourcesTable />
</section>
<footer className={"foot"}>
<span>{"نکسورا · نمونهٔ رابط کاربری · بدون ارسال یا ذخیرهٔ دادهٔ عملیاتی"}</span>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/index.html"}}>{"فهرست کل صفحه‌ها"}</SuiteNode>
<SuiteNode tag="a" kind="link" attrs={{"data-route":"","href":"/customer/index.html"}}>{"وب‌اپ مشتری"}</SuiteNode>
</footer>
</main>
</div>
</PanelResourcesPageClient>
  );
}
