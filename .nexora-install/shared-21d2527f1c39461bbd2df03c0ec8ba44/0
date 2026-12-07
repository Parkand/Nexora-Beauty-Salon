import type { ReactNode } from 'react';

// A tiny pre-paint script avoids a light flash when a dark page is loaded directly.
// Interactive state, links and controls are rendered separately by React.
const initialTheme = "try{var m=localStorage.getItem('nexora-theme'),q=new URL(location.href).searchParams.get('theme');if(m!=='light'&&m!=='dark'){m=q==='dark'?'dark':'light';if(q==='light'||q==='dark')localStorage.setItem('nexora-theme',m)}document.documentElement.dataset.theme=m}catch{document.documentElement.dataset.theme='light'}";

import PaletteSettings from './PaletteSettings';
export function Shell({ children, bodyClass, styles, portrait, themeColor }: {children: ReactNode; bodyClass?: string; styles: readonly string[]; portrait?: boolean; themeColor?: string}) {
  return <html lang="fa" dir="rtl" suppressHydrationWarning><head>
    {themeColor && <meta name="theme-color" content={themeColor} />}
    {portrait && <link rel="preload" as="image" href="/reference-ui/assets/portrait.webp" />}
    <script>{initialTheme}</script>
    {styles.map(url=><link key={url} rel="stylesheet" href={url} />)}
  <link rel="stylesheet" href="/champagne/nx-palette.css" /><link rel="stylesheet" href="/champagne/unified-gold.css" /><script>{"try{document.documentElement.dataset.palette=localStorage.getItem('nexora-palette')==='cherry'?'cherry':'gold'}catch{}"}</script></head><body className={bodyClass}>{children}<PaletteSettings /></body></html>;
}
