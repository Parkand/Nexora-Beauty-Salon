import SharedFrame from '@/components/nexora-frame/SharedFrame';
import Stages, { type Query } from "./Stages";
export const dynamic = "force-dynamic";
import { PanelServiceStagesPageClient } from "./PanelServiceStagesPageClient";
import { SuiteNode } from "@/components/suite";
export const metadata = {
  title: "مراحل خدمت و مواد استاندارد | نکسورا",
};
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  return (
    <PanelServiceStagesPageClient>
      <SharedFrame>
          <section className={"intro"}>
            <div className={"intro-copy"}>
              <div className={"crumb"}>
                <SuiteNode
                  tag="a"
                  kind="link"
                  attrs={{ "data-route": "", href: "/index.html" }}
                >
                  {"نکسورا"}
                </SuiteNode>
                {" / کاتالوگ و منابع"}
              </div>
              <p className={"eyebrow"}>{"میز کار نکسورا"}</p>
              <h1>{"مراحل خدمت و مواد استاندارد"}</h1>
              <p className={"lede"}>
                {
                  "تعریف ترکیب مهارت، منابع هم‌زمان و مصرف مواد برای هر مرحلهٔ خدمت."
                }
              </p>
            </div>
            <SuiteNode
              tag="a"
              kind="link"
              attrs={{
                "data-route": "",
                href: "/panel/resources.html",
                className: "btn primary",
              }}
            >
              {"مشاهده منابع"}
              <span className={"glyph"} aria-hidden={"true"}>
                <svg viewBox={"0 0 24 24"}>
                  <path d={"M19 12H5m6-6-6 6 6 6"}></path>
                </svg>
              </span>
            </SuiteNode>
          </section>
          <Stages query={await searchParams} />
          </SharedFrame>
    </PanelServiceStagesPageClient>
  );
}
