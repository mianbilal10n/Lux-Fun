import { motion } from 'framer-motion';
import { SITE_CONFIG } from '../config/siteConfig';

interface LuxLogoProps {
  variant?: 'full' | 'compact' | 'emblem';
  tone?: 'ivory-bg' | 'navy-bg';
  shimmer?: boolean;
  className?: string;
}

/**
 * Brand logo component rendering the official Lux Fun Events gold crown emblem.
 * Seamlessly blended on ivory/champagne surfaces and framed in a royal porcelain-gold
 * circular medallion on deep midnight navy sections.
 */
export function LuxLogo({
  variant = 'full',
  tone = 'ivory-bg',
  shimmer = false,
  className = '',
}: LuxLogoProps) {
  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
        <div
          className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden shrink-0 ${
            tone === 'navy-bg'
              ? 'bg-[#FFFDF9] p-0.5 ring-1 ring-[#E8CB78]/75 shadow-[0_6px_18px_rgba(0,0,0,0.3)]'
              : 'ring-1 ring-[#B8923A]/25'
          }`}
        >
          <img
            src={SITE_CONFIG.logoUrl}
            alt="Lux Fun Events logo"
            className={`w-full h-full object-cover scale-[1.08] ${
              tone === 'ivory-bg' ? 'mix-blend-multiply' : ''
            }`}
          />
        </div>
        <span
          className={`font-logo text-sm sm:text-base tracking-[0.22em] font-semibold whitespace-nowrap shrink-0 ${
            tone === 'navy-bg' ? 'text-[#FBF6EA]' : 'text-[#14192B]'
          }`}
        >
          LUX FUN
        </span>
      </div>
    );
  }

  const sizeClass =
    variant === 'emblem'
      ? 'w-36 h-36 sm:w-44 sm:h-44'
      : 'w-44 h-44 sm:w-52 sm:h-52';

  const medallion = (
    <div
      className={`relative inline-flex items-center justify-center rounded-full aspect-square shrink-0 ${sizeClass} ${
        tone === 'navy-bg'
          ? 'bg-[#FFFDF9] p-2 ring-1 ring-[#E8CB78]/80 shadow-[0_20px_54px_rgba(0,0,0,0.45),0_0_42px_rgba(232,203,120,0.2)]'
          : 'bg-[#FFFDF9] p-1.5 ring-1 ring-[#B8923A]/45 shadow-[0_14px_34px_rgba(20,25,43,0.08)]'
      } ${className}`}
    >
      {/* Subtle outer gold hairline halo on dark surfaces */}
      {tone === 'navy-bg' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-full border border-[#E8CB78]/32"
        />
      )}

      {/* Inner clipped circular logo */}
      <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center bg-[#FFFDF9]">
        <img
          src={SITE_CONFIG.logoUrl}
          alt="Lux Fun Events gold crown emblem"
          className="w-full h-full object-cover scale-[1.05]"
        />

        {shimmer && (
          <motion.div
            aria-hidden="true"
            initial={{ x: '-140%' }}
            animate={{ x: '240%' }}
            transition={{
              repeat: Infinity,
              repeatDelay: 4.2,
              duration: 1.75,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="pointer-events-none absolute inset-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#FFF9E6]/55 to-transparent"
          />
        )}
      </div>
    </div>
  );

  return medallion;
}

/**
 * Subtle baroque corner flourish SVG for cards and frames.
 */
export function CornerOrnament({
  position,
  className = '',
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}) {
  const rotation =
    position === 'tl'
      ? ''
      : position === 'tr'
        ? 'scale-x-[-1]'
        : position === 'bl'
          ? 'scale-y-[-1]'
          : 'scale-[-1]';
  const placement =
    position === 'tl'
      ? 'top-2.5 left-2.5'
      : position === 'tr'
        ? 'top-2.5 right-2.5'
        : position === 'bl'
          ? 'bottom-2.5 left-2.5'
          : 'bottom-2.5 right-2.5';

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${placement} ${rotation} ${className}`}
    >
      <path d="M2 26V8C2 4.686 4.686 2 8 2H26" stroke="#B8923A" strokeWidth="1" opacity="0.65" />
      <path d="M6 18V10C6 7.79 7.79 6 10 6H18" stroke="#E8CB78" strokeWidth="0.8" opacity="0.6" />
      <circle cx="8" cy="8" r="1.4" fill="#B8923A" opacity="0.8" />
    </svg>
  );
}

/**
 * Tiny crown divider used between editorial headings and content.
 */
export function CrownDivider({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const line = tone === 'dark' ? 'bg-[#E8CB78]/35' : 'bg-[#B8923A]/35';
  const gold = tone === 'dark' ? '#E8CB78' : '#9C7A27';
  return (
    <div className="flex items-center justify-center gap-3 my-4" aria-hidden="true">
      <span className={`h-px w-10 sm:w-14 ${line}`} />
      <svg width="20" height="13" viewBox="0 0 24 16" fill="none">
        <path d="M2 13L1 4L7 8L12 1.5L17 8L23 4L22 13H2Z" fill={gold} opacity="0.88" />
        <rect x="2" y="13.5" width="20" height="1.6" rx="0.8" fill={gold} />
      </svg>
      <span className={`h-px w-10 sm:w-14 ${line}`} />
    </div>
  );
}
