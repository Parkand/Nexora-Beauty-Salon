import PopularPhotos from './CustomerCardPhotos';
import type { ReactNode } from 'react';
export default function CustomerHomePortraitLayout({ children }: { children: ReactNode }) {
  return <div data-nx-home-portrait="v1" style={{ display: 'contents' }}><style>{'[data-nx-home-portrait="v1"] .hero img:first-of-type { content: url("/customer-home-portrait.webp"); }'}</style>{children}<PopularPhotos /></div>;
}
