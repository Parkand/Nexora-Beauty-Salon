import type { ReactNode } from "react";
import { Shell } from "@/components/shell";
export default function Layout({children}:{children:ReactNode}) { return <Shell styles={["/reference-ui/booking/styles.css","/reference-ui/shared/theme.css","/reference-ui/booking/booking-themes.css","/reference-ui/app-links.css","/champagne/theme.css"]} bodyClass="is-booking" themeColor="#fbf4ea">{children}</Shell>; }
