import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowDown, MessageCircle } from 'lucide-react';
import {
  HERO_SLIDES,
  buildWhatsAppUrl,
  trackWhatsAppClick,
} from '../config/siteConfig';
import { Language, TRANSLATIONS } from '../config/translations';
import { LuxLogo } from './LuxLogo';
import {
  BalloonPopButton,
  FloatingBalloons,
  GoldConfetti,
  MagneticWrap,
} from './LuxuryMotion';

interface HeroSectionProps {
  lang: Language;
  onPlanClick: () => void;
}

export function HeroSection({ lang, onPlanClick }: HeroSectionProps) {
  const t = TRANSLATIONS[lang];
  const reduced = useReducedMotion();
  const [slideIdx, setSlideIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => window.clearInterval(id);
  }, []);

  const headlineWords = t.hero.headlineStart.split(' ');
  const waHref = buildWhatsAppUrl(t.whatsappWidget.defaultMessage);

  return (
    <>
      <section
        id="hero"
        ref={sectionRef}
        className="relative w-full min-h-[88svh] lg:min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#14192B] pt-24 pb-20 lg:pt-28 lg:pb-24"
      >
        {/* Crossfading parallax background photography */}
        <motion.div
          style={reduced ? undefined : { y: bgY, scale: bgScale }}
          className="absolute inset-0 z-0"
        >
          <AnimatePresence mode="sync">
            {HERO_SLIDES.map(
              (slide, idx) =>
                idx === slideIdx && (
                  <motion.img
                    key={slide.src}
                    src={slide.src}
                    alt={lang === 'ar' ? slide.altAr : slide.altEn}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: reduced ? 1 : 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute inset-0 w-full h-full object-cover ${slide.filterClass}`}
                  />
                )
            )}
          </AnimatePresence>

          {/* Rich measured contrast scrim so ivory & gold copy sings */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#14192B]/78 via-[#14192B]/56 to-[#14192B]/86" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,25,43,0.18)_0%,rgba(14,18,32,0.72)_100%)]" />
        </motion.div>

        {/* Gold atmospheric motion layers */}
        <GoldConfetti count={18} />
        <FloatingBalloons density="hero" />

        {/* Subtle arched architectural hairline framing the hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 sm:inset-x-10 lg:inset-x-16 top-20 bottom-6 border border-[#E8CB78]/20 rounded-t-[180px] sm:rounded-t-[260px] hidden sm:block"
        />

        {/* Content */}
        <motion.div
          style={reduced ? undefined : { y: textY }}
          className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 text-center"
        >
          {/* Floating Gold Crown Emblem with shimmer */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center mb-4 sm:mb-6"
          >
            <LuxLogo variant="emblem" tone="navy-bg" shimmer className="max-w-[155px] sm:max-w-[185px]" />
          </motion.div>

          {/* Small wide-spaced uppercase gold label */}
          <motion.p
            initial={reduced ? undefined : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className={`font-logo text-[11px] sm:text-xs text-[#E8CB78] mb-5 ${
              lang === 'ar' ? 'tracking-normal font-arabic text-sm' : 'tracking-[0.3em] uppercase'
            }`}
          >
            {t.hero.eyebrow}
          </motion.p>

          {/* Split-text editorial headline */}
          <h1
            className="font-display font-medium text-[#FBF6EA] mx-auto max-w-4xl leading-[1.06]"
            style={{
              fontSize: 'clamp(2.55rem, 5.8vw, 4.9rem)',
              textWrap: 'balance',
            }}
          >
            {headlineWords.map((word, idx) => (
              <span key={idx} className="inline-block overflow-hidden me-[0.22em] align-bottom">
                <motion.span
                  initial={reduced ? undefined : { y: '105%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.18 + idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
            <span className="inline-block overflow-hidden align-bottom">
              <motion.span
                initial={reduced ? undefined : { y: '105%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.18 + headlineWords.length * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block italic text-gold-foil animate-gold-shimmer pe-1"
              >
                {t.hero.headlineAccent}
              </motion.span>
            </span>
          </h1>

          {/* Arabic signature line */}
          <motion.p
            initial={reduced ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.48 }}
            className="font-arabic text-2xl sm:text-3xl text-[#E8CB78] mt-3 sm:mt-4"
            dir="rtl"
          >
            {t.hero.arabicLine}
          </motion.p>

          {/* Concise intro */}
          <motion.p
            initial={reduced ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.56 }}
            className="font-body font-light text-[#F3E9D2]/90 text-base sm:text-lg max-w-2xl mx-auto mt-5 leading-relaxed"
          >
            {t.hero.intro}
          </motion.p>

          {/* Clean unboxed metadata tags with subtle typographic separators (no pills!) */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className={`mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-[13px] text-[#E8CB78]/90 ${
              lang === 'ar' ? 'font-arabic text-sm' : 'tracking-[0.18em] uppercase font-body'
            }`}
          >
            {t.hero.tags.map((tag, idx) => (
              <span key={tag} className="inline-flex items-center gap-3">
                <span>{tag}</span>
                {idx < t.hero.tags.length - 1 && (
                  <span aria-hidden="true" className="text-[#B8923A]">
                    ·
                  </span>
                )}
              </span>
            ))}
          </motion.div>

          {/* Two clear CTAs */}
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.74 }}
            className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <MagneticWrap>
              <BalloonPopButton
                onClick={onPlanClick}
                className="bg-gold-foil animate-gold-shimmer text-[#14192B] font-medium text-sm tracking-[0.08em] px-8 py-4 rounded-sm shadow-[0_12px_36px_rgba(232,203,120,0.28)] hover:brightness-105 transition-all cursor-pointer whitespace-nowrap min-w-[200px]"
              >
                {t.hero.ctaPrimary}
              </BalloonPopButton>
            </MagneticWrap>

            <MagneticWrap>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('hero_secondary')}
                className="btn-gold-wipe inline-flex items-center justify-center gap-2.5 border border-[#E8CB78]/70 text-[#FBF6EA] hover:text-[#14192B] font-medium text-sm tracking-[0.06em] px-8 py-4 rounded-sm transition-colors whitespace-nowrap min-w-[200px]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.7} />
                <span>{t.hero.ctaSecondary}</span>
              </a>
            </MagneticWrap>
          </motion.div>

          {/* Slide switcher dots (accessible indicator for crossfade setups) */}
          <div className="mt-10 flex items-center justify-center gap-2.5">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSlideIdx(i)}
                aria-label={`View hero setup ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                  i === slideIdx ? 'w-8 bg-[#E8CB78]' : 'w-2 bg-[#FBF6EA]/35 hover:bg-[#FBF6EA]/60'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Scroll cue */}
        <a
          href="#about"
          aria-label={t.hero.scrollCue}
          className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center gap-1.5 text-[#E8CB78]/85 hover:text-[#E8CB78] transition-colors"
        >
          <span
            className={`text-[10px] ${
              lang === 'ar' ? 'font-arabic text-xs' : 'tracking-[0.26em] uppercase font-logo'
            }`}
          >
            {t.hero.scrollCue}
          </span>
          <motion.span
            animate={reduced ? undefined : { y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4" strokeWidth={1.4} />
          </motion.span>
        </a>
      </section>

      {/* Infinite slow marquee strip of occasions */}
      <div
        aria-label="Occasions we celebrate"
        className="w-full overflow-hidden bg-[#F3E9D2] border-y border-[#E7DCC3] py-5 sm:py-6"
      >
        <div className="animate-marquee items-center">
          {[...t.marquee, ...t.marquee].map((item, idx) => (
            <div key={idx} className="flex items-center shrink-0">
              <span
                className={`text-3xl sm:text-5xl lg:text-[54px] px-6 sm:px-10 select-none whitespace-nowrap ${
                  lang === 'ar'
                    ? 'font-arabic text-[#9C7A27]/80 font-normal'
                    : idx % 2 === 0
                      ? 'font-display italic font-medium text-outline-gold'
                      : 'font-display italic font-medium text-[#9C7A27]/78'
                }`}
              >
                {item}
              </span>
              <span aria-hidden="true" className="text-[#B8923A] text-sm">
                ✦
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
