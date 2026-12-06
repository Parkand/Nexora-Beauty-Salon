import SharedFrame from '@/components/nexora-frame/SharedFrame';
import {ServiceEditor,type Query} from "./ServiceEditor";
export const dynamic="force-dynamic";
import { PanelServiceEditPageClient } from "./PanelServiceEditPageClient";
import { SuiteNode } from "@/components/suite";
import type { Metadata } from "next";
export const metadata: Metadata = {"title":"تعریف خدمت و قیمت‌گذاری | نکسورا"};
export default async function Page({searchParams}:{searchParams:Promise<Query>}){ const query=await searchParams;const branch=typeof query.branch==='string'?query.branch:'';return <PanelServiceEditPageClient>
<SharedFrame><div className={"crumb"}>نکسورا / کاتالوگ و منابع</div><ServiceEditor query={await searchParams}/></SharedFrame>
</PanelServiceEditPageClient>; }
