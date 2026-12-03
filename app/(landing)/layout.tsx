import type { ReactNode } from "react";
import type { Viewport } from "next";
import { Shell } from "@/components/shell";
export const viewport: Viewport = {viewportFit:"cover"};
export default function Layout({children}:{children:ReactNode}) { return <Shell styles={[
  "/reference-ui/styles.css",
  "/reference-ui/shared/theme.css",
  "/reference-ui/landing-themes.css",
  "/reference-ui/app-links.css",
]} portrait themeColor="#151013">{children}</Shell>; }
