import type { ReactNode } from "react";
import type { Viewport } from "next";
import { Shell } from "@/components/shell";
export default function Layout({children}:{children:ReactNode}) { return <Shell styles={["/shared/ui.css"]} bodyClass="public-page">{children}</Shell>; }
