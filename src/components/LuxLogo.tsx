import { useId } from 'react';
import { motion } from 'framer-motion';

interface LuxLogoProps {
  variant?: 'full' | 'compact' | 'emblem';
  tone?: 'ivory-bg' | 'navy-bg';
  shimmer?: boolean;
  className?: string;
}

/**
 * Single replaceable brand logo component for Lux Fun Events.
 * Ornate baroque gold frame, royal crown above "LUX FUN", flanked by gold balloon clusters,
 * with "LUX FUN EVENTS" beneath. Owner can replace this SVG with an <img> of their real logo.
 */
export function LuxLogo({
  variant = 'full',
  tone = 'ivory-bg',
  shimmer = false,
  className = '',
}: LuxLogoProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `luxGold-${uid}`;
  const shineId = `luxBalloon-${uid}`;
  const textFill = tone === 'navy-bg' ? '#FBF6EA' : '#14192B';
  const subFill = tone === 'navy-bg' ? '#E8CB78' : '#8C6C20';

  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
        <svg
          width="38"
          height="34"
          viewBox="0 0 80 72"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9C7A27" />
              <stop offset="48%" stopColor="#E8CB78" />
              <stop offset="100%" stopColor="#B8923A" />
            </linearGradient>
          </defs>
          {/* Left miniature balloons */}
          <ellipse cx="14" cy="36" rx="5" ry="6.5" fill={`url(#${gradId})`} opacity="0.88" />
          <ellipse cx="20" cy="44" rx="4" ry="5.2" fill={`url(#${gradId})`} opacity="0.72" />
          <path d="M14 42.5C14 48 18 52 21 56" stroke={`url(#${gradId})`} strokeWidth="1" />
          {/* Right miniature balloons */}
          <ellipse cx="66" cy="36" rx="5" ry="6.5" fill={`url(#${gradId})`} opacity="0.88" />
          <ellipse cx="60" cy="44" rx="4" ry="5.2" fill={`url(#${gradId})`} opacity="0.72" />
          <path d="M66 42.5C66 48 62 52 59 56" stroke={`url(#${gradId})`} strokeWidth="1" />
          {/* Ornate oval crest */}
          <ellipse cx="40" cy="42" rx="22" ry="18" stroke={`url(#${gradId})`} strokeWidth="1.8" />
          <ellipse cx="40" cy="42" rx="18.5" ry="14.5" stroke={`url(#${gradId})`} strokeWidth="0.9" opacity="0.75" />
          {/* Crown */}
          <path
            d="M27 20L31 10L40 16L49 10L53 20H27Z"
            fill={`url(#${gradId})`}
          />
          <circle cx="31" cy="8.5" r="1.8" fill="#E8CB78" />
          <circle cx="40" cy="6.5" r="2.2" fill="#E8CB78" />
          <circle cx="49" cy="8.5" r="1.8" fill="#E8CB78" />
          <rect x="27" y="21" width="26" height="2.2" rx="1" fill={`url(#${gradId})`} />
          {/* Monogram */}
          <text
            x="40"
            y="47"
            textAnchor="middle"
            fontFamily="Cinzel, Georgia, serif"
            fontWeight="600"
            fontSize="13.5"
            letterSpacing="1.5"
            fill={tone === 'navy-bg' ? '#E8CB78' : '#8C6C20'}
          >
            LF
          </text>
        </svg>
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

  const content = (
    <svg
      viewBox="0 0 360 225"
      fill="none"
      role="img"
      aria-label="Lux Fun Events gold crown emblem"
      className={`w-full h-auto ${variant === 'emblem' ? 'max-w-[220px]' : 'max-w-[300px]'} ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9C7A27" />
          <stop offset="32%" stopColor="#C9A246" />
          <stop offset="56%" stopColor="#E8CB78" />
          <stop offset="82%" stopColor="#B8923A" />
          <stop offset="100%" stopColor="#9C7A27" />
        </linearGradient>
        <radialGradient id={shineId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFF5D6" />
          <stop offset="40%" stopColor="#E8CB78" />
          <stop offset="85%" stopColor="#B8923A" />
          <stop offset="100%" stopColor="#8C6C20" />
        </radialGradient>
        <linearGradient id={`${gradId}-shimmer`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
          <stop offset="50%" stopColor="rgba(255,248,220,0.65)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>

      {/* Left cluster of gold balloons */}
      <g opacity="0.96">
        <path
          d="M52 108C53 128 60 144 74 158M34 128C41 143 56 154 74 158M68 124C69 138 71 149 74 158"
          stroke={`url(#${gradId})`}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <ellipse cx="52" cy="86" rx="16" ry="21" fill={`url(#${shineId})`} />
        <ellipse cx="47" cy="79" rx="3.2" ry="6.2" transform="rotate(-18 47 79)" fill="#FFF8E2" opacity="0.55" />
        <ellipse cx="32" cy="110" rx="13" ry="17" fill={`url(#${shineId})`} opacity="0.9" />
        <ellipse cx="28" cy="104" rx="2.5" ry="4.5" transform="rotate(-18 28 104)" fill="#FFF8E2" opacity="0.48" />
        <ellipse cx="67" cy="112" rx="11" ry="14" fill={`url(#${shineId})`} opacity="0.86" />
        <path d="M51 107L53 107L54 110H50L51 107Z" fill="#9C7A27" />
        <path d="M31 127L33 127L34 129.5H30L31 127Z" fill="#9C7A27" />
        <path d="M66 126L68 126L69 128.5H65L66 126Z" fill="#9C7A27" />
      </g>

      {/* Right cluster of gold balloons */}
      <g opacity="0.96">
        <path
          d="M308 108C307 128 300 144 286 158M326 128C319 143 304 154 286 158M292 124C291 138 289 149 286 158"
          stroke={`url(#${gradId})`}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <ellipse cx="308" cy="86" rx="16" ry="21" fill={`url(#${shineId})`} />
        <ellipse cx="303" cy="79" rx="3.2" ry="6.2" transform="rotate(-18 303 79)" fill="#FFF8E2" opacity="0.55" />
        <ellipse cx="328" cy="110" rx="13" ry="17" fill={`url(#${shineId})`} opacity="0.9" />
        <ellipse cx="324" cy="104" rx="2.5" ry="4.5" transform="rotate(-18 324 104)" fill="#FFF8E2" opacity="0.48" />
        <ellipse cx="293" cy="112" rx="11" ry="14" fill={`url(#${shineId})`} opacity="0.86" />
        <path d="M307 107L309 107L310 110H306L307 107Z" fill="#9C7A27" />
        <path d="M327 127L329 127L330 129.5H326L327 127Z" fill="#9C7A27" />
        <path d="M292 126L294 126L295 128.5H291L292 126Z" fill="#9C7A27" />
      </g>

      {/* Ornate baroque scroll frame */}
      <g>
        <path
          d="M110 70C92 70 84 82 84 114C84 146 92 158 110 158H250C268 158 276 146 276 114C276 82 268 70 250 70H110Z"
          stroke={`url(#${gradId})`}
          strokeWidth="2.4"
        />
        <path
          d="M114 77C99 77 92 86 92 114C92 142 99 151 114 151H246C261 151 268 142 268 114C268 86 261 77 246 77H114Z"
          stroke={`url(#${gradId})`}
          strokeWidth="1"
          opacity="0.8"
        />
        {/* Baroque corner curls */}
        <path
          d="M84 95C76 92 72 82 78 74C83 68 92 70 98 76M276 95C284 92 288 82 282 74C277 68 268 70 262 76M84 133C76 136 72 146 78 154C83 160 92 158 98 152M276 133C284 136 288 146 282 154C277 160 268 158 262 152"
          stroke={`url(#${gradId})`}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Top and bottom crest flourishes */}
        <path
          d="M148 70C156 59 169 57 180 65C191 57 204 59 212 70"
          stroke={`url(#${gradId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M144 158C156 171 170 171 180 164C190 171 204 171 216 158"
          stroke={`url(#${gradId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="180" cy="171" r="2.8" fill={`url(#${gradId})`} />
        <path d="M98 114L86 114M262 114L274 114" stroke={`url(#${gradId})`} strokeWidth="1.3" strokeLinecap="round" />
      </g>

      {/* Royal gold crown above frame */}
      <g>
        <path
          d="M146 47L140 24L159 35L171 15L180 31L189 15L201 35L220 24L214 47H146Z"
          fill={`url(#${gradId})`}
          stroke="#9C7A27"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <rect x="145" y="48.5" width="70" height="5.5" rx="2.75" fill={`url(#${gradId})`} />
        <circle cx="140" cy="22" r="2.8" fill="#E8CB78" />
        <circle cx="171" cy="13" r="3" fill="#E8CB78" />
        <circle cx="180" cy="26" r="2.2" fill="#FFF4CC" />
        <circle cx="189" cy="13" r="3" fill="#E8CB78" />
        <circle cx="220" cy="22" r="2.8" fill="#E8CB78" />
        <circle cx="163" cy="51.2" r="1.4" fill="#FFF4CC" />
        <circle cx="180" cy="51.2" r="1.8" fill="#FFF4CC" />
        <circle cx="197" cy="51.2" r="1.4" fill="#FFF4CC" />
      </g>

      {/* Primary serif letters inside frame */}
      <text
        x="180"
        y="125"
        textAnchor="middle"
        fontFamily="Cinzel, Georgia, serif"
        fontWeight="600"
        fontSize="35"
        letterSpacing="4.5"
        fill={tone === 'navy-bg' ? `url(#${gradId})` : textFill}
      >
        LUX FUN
      </text>

      {/* Secondary descriptor line beneath */}
      <line x1="88" y1="196" x2="112" y2="196" stroke={`url(#${gradId})`} strokeWidth="1" opacity="0.7" />
      <text
        x="180"
        y="201"
        textAnchor="middle"
        fontFamily="Cinzel, Georgia, serif"
        fontWeight="500"
        fontSize="13.5"
        letterSpacing="5"
        fill={subFill}
      >
        LUX FUN EVENTS
      </text>
      <line x1="248" y1="196" x2="272" y2="196" stroke={`url(#${gradId})`} strokeWidth="1" opacity="0.7" />
    </svg>
  );

  if (!shimmer) return content;

  return (
    <div className="relative inline-block overflow-hidden">
      {content}
      <motion.div
        aria-hidden="true"
        initial={{ x: '-120%' }}
        animate={{ x: '220%' }}
        transition={{ repeat: Infinity, repeatDelay: 4.5, duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#FFF6DC]/35 to-transparent"
      />
    </div>
  );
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
    position === 'tl' ? '' : position === 'tr' ? 'scale-x-[-1]' : position === 'bl' ? 'scale-y-[-1]' : 'scale-[-1]';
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
