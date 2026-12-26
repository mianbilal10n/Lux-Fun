import { useState, ImgHTMLAttributes } from 'react';
import { Crown } from 'lucide-react';

interface SmartImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  alt: string;
  objectPosition?: string;
  fallbackTitle?: string;
  aspectClassName?: string;
  priority?: boolean;
}

/**
 * Resilient lazy-loaded blur-up image component with styled champagne/gold fallback.
 */
export function SmartImage({
  src,
  alt,
  objectPosition = 'center center',
  fallbackTitle,
  className = '',
  aspectClassName = '',
  priority = false,
  ...rest
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#F3E9D2] via-[#FBF6EA] to-[#E7DCC3] text-[#9C7A27] ${aspectClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Crown className="w-8 h-8 mb-2 opacity-60" strokeWidth={1.3} />
        {fallbackTitle && (
          <span className="font-display text-sm tracking-wide text-[#6A6155] px-4 text-center">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFE4CC] ${aspectClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        style={{ objectPosition }}
        className={`w-full h-full object-cover transition-all duration-700 ease-out will-change-transform ${
          loaded ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-md scale-105'
        } ${className}`}
        {...rest}
      />
    </div>
  );
}
