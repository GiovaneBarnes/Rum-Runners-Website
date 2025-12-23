import { Button } from '@/components/ui/button';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { facebookConfig } from '@/content/facebook';

interface FacebookSpecialsCTAProps {
  variant?: 'primary' | 'secondary';
  size?: 'default' | 'lg';
  className?: string;
}

export function FacebookSpecialsCTA({
  variant = 'primary',
  size = 'lg',
  className = ""
}: FacebookSpecialsCTAProps) {
  const buttonText = variant === 'primary' ? 'Daily & Nightly Specials' : 'View Specials on Facebook';

  return (
    <ExternalLink href={facebookConfig.specialsUrl}>
      <Button
        size={size}
        className={`bg-gray-800 hover:bg-gray-900 text-white ${className}`}
        aria-label="View daily and nightly specials on Facebook"
      >
        {buttonText}
      </Button>
    </ExternalLink>
  );
}