import { Button } from '@/components/ui/button';
import { siteConfig } from '@/content/siteData';
import { openDirectionsNativeFirst } from '@/lib/utils';

export function MobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 md:hidden z-50">
      <div className="flex gap-4 max-w-md mx-auto">
        <Button
          className="flex-1 bg-amber-600 hover:bg-amber-700 text-white"
          onClick={() => window.open(`tel:${siteConfig.phone}`)}
        >
          Call Now
        </Button>
        <Button
          variant="outline"
          className="flex-1"
          onClick={openDirectionsNativeFirst}
        >
          Directions
        </Button>
      </div>
    </div>
  );
}