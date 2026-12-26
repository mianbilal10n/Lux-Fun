import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  AnimatePresence,
} from 'framer-motion';

/**
 * Thin fixed scroll-progress hairline at the top of the viewport.
 */
export function ScrollProgressLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 inset-x-0 h-[2.5px] z-[70] bg-gradient-to-r from-[#9C7A27] via-[#E8CB78] to-[#B8923A] pointer-events-none"
    />
  );
}

/**
 * Custom soft circular desktop cursor that morphs into a "View" label over images
 * and gently pulls toward interactive controls. Automatically hidden on touch devices.
 */
export function LuxuryCursor({ viewLabel }: { viewLabel: string }) {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<'default' | 'view' | 'interactive'>('default');
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const smoothX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (reduced || typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-cursor="view"]')) {
        setMode('view');
      } else if (target.closest('a, button, [role="button"], input, select, textarea')) {
        setMode('interactive');
      } else {
        setMode('default');
      }
    };

    const onLeave = () => setVisible(false);
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY, reduced]);

  if (!enabled || !visible) return null;

  const size = mode === 'view' ? 76 : mode === 'interactive' ? 42 : 24;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[90] pointer-events-none rounded-full flex items-center justify-center transition-[width,height,background-color,border-color] duration-200 ease-out"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
        width: size,
        height: size,
        border:
          mode === 'view'
            ? '1px solid rgba(232, 203, 120, 0.9)'
            : '1px solid rgba(184, 146, 58, 0.65)',
        backgroundColor:
          mode === 'view'
            ? 'rgba(20, 25, 43, 0.86)'
            : mode === 'interactive'
              ? 'rgba(232, 203, 120, 0.16)'
              : 'rgba(232, 203, 120, 0.08)',
        backdropFilter: mode === 'view' ? 'blur(4px)' : 'none',
      }}
    >
      {mode === 'view' && (
        <span className="font-logo text-[10px] tracking-[0.22em] uppercase text-[#E8CB78]">
          {viewLabel}
        </span>
      )}
      {mode === 'default' && <span className="w-1.5 h-1.5 rounded-full bg-[#B8923A]" />}
    </motion.div>
  );
}

/**
 * Floating ambient gold balloons that gently rise and sway with pointer movement.
 */
export function FloatingBalloons({
  density = 'hero',
  className = '',
}: {
  density?: 'hero' | 'footer';
  className?: string;
}) {
  const reduced = useReducedMotion();
  const pointerX = useMotionValue(0);
  const swayX = useSpring(pointerX, { stiffness: 35, damping: 18 });

  useEffect(() => {
    if (reduced || density !== 'hero') return;
    const onMove = (e: MouseEvent) => {
      const ratio = (e.clientX / window.innerWidth - 0.5) * 26;
      pointerX.set(ratio);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [density, pointerX, reduced]);

  const balloons =
    density === 'hero'
      ? [
          { left: '6%', size: 42, delay: 0, dur: 17, opacity: 0.42 },
          { left: '13%', size: 28, delay: 4, dur: 21, opacity: 0.28 },
          { left: '84%', size: 38, delay: 2, dur: 19, opacity: 0.36 },
          { left: '91%', size: 48, delay: 7, dur: 22, opacity: 0.40 },
          { left: '76%', size: 24, delay: 9, dur: 16, opacity: 0.26 },
        ]
      : [
          { left: '8%', size: 36, delay: 0, dur: 18, opacity: 0.30 },
          { left: '24%', size: 26, delay: 5, dur: 22, opacity: 0.20 },
          { left: '78%', size: 40, delay: 3, dur: 20, opacity: 0.28 },
          { left: '90%', size: 28, delay: 7, dur: 17, opacity: 0.22 },
        ];

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: density === 'hero' && !reduced ? swayX : 0 }}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {balloons.map((b, i) => (
        <motion.div
          key={i}
          initial={reduced ? { y: '25vh', opacity: b.opacity } : { y: '105%', opacity: 0 }}
          animate={
            reduced
              ? { y: '25vh', opacity: b.opacity }
              : {
                  y: ['105%', '-25%'],
                  x: [0, i % 2 === 0 ? 18 : -16, 0],
                  opacity: [0, b.opacity, b.opacity, 0],
                }
          }
          transition={
            reduced
              ? undefined
              : {
                  repeat: Infinity,
                  duration: b.dur,
                  delay: b.delay,
                  ease: 'linear',
                }
          }
          style={{ left: b.left, width: b.size, height: b.size * 1.48 }}
          className="absolute bottom-0"
        >
          <svg viewBox="0 0 60 92" fill="none" className="w-full h-full">
            <defs>
              <radialGradient id={`fb-${density}-${i}`} cx="34%" cy="28%" r="72%">
                <stop offset="0%" stopColor="#FFF6DC" />
                <stop offset="38%" stopColor="#E8CB78" />
                <stop offset="82%" stopColor="#B8923A" />
                <stop offset="100%" stopColor="#8A6A1D" />
              </radialGradient>
            </defs>
            <ellipse cx="30" cy="30" rx="22" ry="28" fill={`url(#fb-${density}-${i})`} />
            <ellipse cx="22" cy="19" rx="4" ry="8" transform="rotate(-18 22 19)" fill="#FFF8E5" opacity="0.55" />
            <path d="M27.5 57.5L32.5 57.5L34 62H26L27.5 57.5Z" fill="#9C7A27" />
            <path d="M30 62C34 70 25 78 30 90" stroke="#E8CB78" strokeWidth="1" opacity="0.65" />
          </svg>
        </motion.div>
      ))}
    </motion.div>
  );
}

/**
 * Drifting gold confetti speckles and gentle bokeh light orbs.
 */
export function GoldConfetti({ count = 16 }: { count?: number }) {
  const reduced = useReducedMotion();
  const pieces = Array.from({ length: count }, (_, i) => ({
    left: `${(i * 13 + 7) % 94}%`,
    top: `${(i * 19 + 5) % 88}%`,
    size: i % 3 === 0 ? 7 : i % 2 === 0 ? 5 : 4,
    rot: (i * 47) % 180,
    delay: (i * 0.65) % 6,
    dur: 6 + (i % 5) * 1.4,
    isBokeh: i % 4 === 0,
  }));

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((p, idx) => (
        <motion.span
          key={idx}
          style={{
            left: p.left,
            top: p.top,
            width: p.isBokeh ? p.size * 5.2 : p.size,
            height: p.isBokeh ? p.size * 5.2 : p.size * 0.45,
          }}
          initial={{ opacity: p.isBokeh ? 0.14 : 0.45, rotate: p.rot }}
          animate={
            reduced
              ? undefined
              : {
                  y: [0, 18, -8, 0],
                  rotate: [p.rot, p.rot + (p.isBokeh ? 0 : 90)],
                  opacity: p.isBokeh ? [0.08, 0.22, 0.08] : [0.25, 0.72, 0.25],
                }
          }
          transition={{
            repeat: Infinity,
            duration: p.dur,
            delay: p.delay,
            ease: 'easeInOut',
          }}
          className={`absolute ${
            p.isBokeh
              ? 'rounded-full bg-[#E8CB78] blur-xl'
              : 'rounded-[1px] bg-gradient-to-r from-[#9C7A27] via-[#F2E1A6] to-[#B8923A]'
          }`}
        />
      ))}
    </div>
  );
}

/**
 * Staggered masked editorial reveal for headings and sections.
 */
export function EditorialReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Magnetic hover wrapper for buttons and CTAs (subtle on pointer devices).
 */
export function MagneticWrap({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18 });
  const sy = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.16);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.16);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Playful balloon-pop gold burst triggered when clicking the main hero CTA.
 */
export function BalloonPopButton({
  children,
  onClick,
  className = '',
  type = 'button',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
}) {
  const [burstKey, setBurstKey] = useState(0);
  const reduced = useReducedMotion();

  const handleClick = () => {
    if (!reduced) setBurstKey((k) => k + 1);
    onClick?.();
  };

  return (
    <div className="relative inline-block">
      <button type={type} onClick={handleClick} className={className}>
        {children}
      </button>
      <AnimatePresence>
        {burstKey > 0 && (
          <div
            key={burstKey}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            {Array.from({ length: 10 }, (_, i) => {
              const angle = (i / 10) * Math.PI * 2;
              const dist = 42 + (i % 3) * 14;
              return (
                <motion.span
                  key={i}
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={{
                    x: Math.cos(angle) * dist,
                    y: Math.sin(angle) * dist - 10,
                    scale: 0,
                    opacity: 0,
                  }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute w-2.5 h-2.5 rounded-full"
                  style={{
                    background: i % 2 === 0 ? '#E8CB78' : i % 3 === 0 ? '#F4DCD6' : '#B8923A',
                  }}
                />
              );
            })}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Subtle 3D tilt wrapper for desktop cards.
 */
export function TiltCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const sx = useSpring(rotateX, { stiffness: 180, damping: 20 });
  const sy = useSpring(rotateY, { stiffness: 180, damping: 20 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * 5);
    rotateY.set(px * 5);
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        rotateX: sx,
        rotateY: sy,
        transformPerspective: 1000,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
