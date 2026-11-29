import type { ReactNode } from "react";
import type { Viewport } from "next";
import { Shell } from "@/components/shell";
export default function Layout({children}:{children:ReactNode}) { return <Shell styles={["/reference-ui/booking/styles.css","/reference-ui/shared/theme.css","/reference-ui/booking/booking-themes.css"]} bodyClass="is-booking" themeColor="#fbf4ea">{children}</Shell>; }
