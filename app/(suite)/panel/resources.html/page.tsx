import SharedFrame from '@/components/nexora-frame/SharedFrame';
import { PanelResourcesPageClient } from "./PanelResourcesPageClient";
import { SuiteNode } from "@/components/suite";
import type { Metadata } from "next";
import { ResourceFilters } from "./ResourceFilters";
import { ResourcesTable } from "./ResourcesTable";
export const metadata: Metadata = {"title":"منابع، صندلی و تجهیزات | نکسورا"};
export default function Page() {
  return (
    <PanelResourcesPageClient>
<SharedFrame>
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
</SharedFrame>
</PanelResourcesPageClient>
  );
}
