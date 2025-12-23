import { usePageTitle } from '@/lib/utils';
import { Hero } from '@/components/sections/Hero';
import { MenuHighlights } from '@/components/sections/MenuHighlights';
import { FacebookReviewsSection } from '@/components/sections/FacebookReviewsSection';
import { GalleryPreview } from '@/components/sections/GalleryPreview';

export function Home() {
  usePageTitle('Rum Runners St. Croix | Waterfront Dining in Christiansted');

  return (
    <div>
      <Hero />
      <MenuHighlights />
      <GalleryPreview />
      <FacebookReviewsSection />
    </div>
  );
}