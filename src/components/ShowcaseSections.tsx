import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  GalleryCategory,
  MEDIA_CONFIG,
  SERVICES,
  SIGNATURE_THEMES,
  buildWhatsAppUrl,
  trackWhatsAppClick,
} from '../config/siteConfig';
import { Language, TRANSLATIONS } from '../config/translations';
import { CornerOrnament, CrownDivider } from './LuxLogo';
import { EditorialReveal, TiltCard } from './LuxuryMotion';
import { SmartImage } from './SmartImage';

/* -------------------------------------------------------------------------- */
/*  4. BRAND STATEMENT (Progressive scroll word highlighting + arch image)    */
/* -------------------------------------------------------------------------- */

function ScrollHighlightWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const start = (index / total) * 0.78;
  const end = Math.min(1, start + 0.14);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block me-[0.26em] transition-colors">
      {word}
    </motion.span>
  );
}

export function BrandStatementSection({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang].statement;
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.78', 'end 0.45'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const words = t.body.split(' ');

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative bg-[#FBF6EA] py-20 sm:py-28 lg:py-36 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Copy column */}
        <div className="lg:col-span-7">
          <p
            className={`text-xs text-[#9C7A27] mb-6 ${
              lang === 'ar' ? 'font-arabic text-base' : 'font-logo tracking-[0.28em] uppercase'
            }`}
          >
            {t.eyebrow}
          </p>

          <h2
            className="font-display text-[#14192B] font-normal leading-[1.26]"
            style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3.25rem)', textWrap: 'balance' }}
          >
            {reduced
              ? t.body
              : words.map((word, idx) => (
                  <ScrollHighlightWord
                    key={`${word}-${idx}`}
                    word={word}
                    index={idx}
                    total={words.length}
                    progress={scrollYProgress}
                  />
                ))}
          </h2>

          <div className="mt-10 pt-6 border-t border-[#E7DCC3] flex items-center gap-4">
            <span className="h-px w-10 bg-[#B8923A]" aria-hidden="true" />
            <p className="font-body text-sm text-[#6A6155] tracking-wide">{t.caption}</p>
          </div>
        </div>

        {/* Arch-masked editorial image with subtle parallax */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            style={reduced ? undefined : { y: imageY }}
            className="relative w-full max-w-[430px]"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-3 border border-[#B8923A]/45 arch-mask pointer-events-none"
            />
            <div data-cursor="view" className="relative arch-mask overflow-hidden shadow-[0_24px_60px_rgba(20,25,43,0.12)]">
              <SmartImage
                src={MEDIA_CONFIG.babyShower}
                alt="Sunlit luxury ivory floral arch and champagne balloon styling"
                objectPosition="center 35%"
                aspectClassName="aspect-[3/4]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  5. SERVICES — Asymmetrical Bento Grid                                     */
/* -------------------------------------------------------------------------- */

export function ServicesSection({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang].services;
  const isRtl = lang === 'ar';

  return (
    <section
      id="services"
      className="relative bg-[#F3E9D2] border-y border-[#E7DCC3] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <EditorialReveal className="text-center max-w-2xl mx-auto mb-14 lg:mb-18">
          <p
            className={`text-xs text-[#9C7A27] mb-3 ${
              isRtl ? 'font-arabic text-base' : 'font-logo tracking-[0.28em] uppercase'
            }`}
          >
            {t.eyebrow}
          </p>
          <h2
            className="font-display text-[#14192B] leading-[1.12]"
            style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.6rem)', textWrap: 'balance' }}
          >
            {t.titleStart}{' '}
            <span className="italic text-gold-foil-dark">{t.titleAccent}</span>
          </h2>
          <CrownDivider />
        </EditorialReveal>

        {/* Asymmetrical 12-column editorial bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
          {SERVICES.map((service, idx) => {
            const spanClass =
              idx === 0
                ? 'lg:col-span-7'
                : idx === 1
                  ? 'lg:col-span-5'
                  : idx === 2
                    ? 'lg:col-span-4'
                    : idx === 3
                      ? 'lg:col-span-4'
                      : 'lg:col-span-4 md:col-span-2';
            const aspectClass =
              idx === 0
                ? 'aspect-[16/10]'
                : idx === 1
                  ? 'aspect-[4/3] lg:aspect-[11/9.4]'
                  : 'aspect-[4/3]';
            const title = isRtl ? service.titleAr : service.titleEn;
            const summary = isRtl ? service.summaryAr : service.summaryEn;
            const detail = isRtl ? service.detailAr : service.detailEn;
            const waHref = buildWhatsAppUrl(isRtl ? service.waMessageAr : service.waMessageEn);

            return (
              <EditorialReveal key={service.id} delay={idx * 0.06} className={spanClass}>
                <TiltCard className="h-full">
                  <article className="group relative h-full flex flex-col bg-[#FBF6EA] border border-[#E7DCC3] overflow-hidden transition-shadow duration-300 hover:shadow-[0_22px_50px_rgba(20,25,43,0.1)]">
                    <div data-cursor="view" className="relative overflow-hidden">
                      <SmartImage
                        src={service.image}
                        alt={title}
                        objectPosition={service.imagePosition}
                        aspectClassName={aspectClass}
                        className="group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14192B]/45 via-transparent to-transparent opacity-65 group-hover:opacity-45 transition-opacity" />
                      <span className="font-logo text-xs tracking-[0.22em] text-[#FBF6EA] absolute top-4 start-4 tabular-nums bg-[#14192B]/70 backdrop-blur-sm px-2.5 py-1">
                        {service.number}
                      </span>
                    </div>

                    <div className="relative flex flex-col flex-1 p-6 sm:p-7">
                      <CornerOrnament position="br" className="opacity-50" />
                      <p className="text-xs text-[#9C7A27] mb-2">{detail}</p>
                      <h3 className="font-display text-2xl sm:text-[28px] text-[#14192B] leading-tight mb-3">
                        {title}
                      </h3>
                      <p className="font-body font-light text-sm sm:text-[15px] text-[#6A6155] leading-relaxed mb-6 flex-1">
                        {summary}
                      </p>

                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackWhatsAppClick(`service_${service.id}`)}
                        className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#14192B] hover:text-[#9C7A27] border-b border-[#B8923A]/55 pb-1 w-fit transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#9C7A27]" strokeWidth={1.8} />
                        <span>{t.inquireBtn}</span>
                        <ArrowUpRight className={`w-3.5 h-3.5 ${isRtl ? '-scale-x-100' : ''}`} />
                      </a>
                    </div>
                  </article>
                </TiltCard>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  6. SIGNATURE THEMES — Desktop tabs, stacked cards on mobile               */
/* -------------------------------------------------------------------------- */

export function SignatureThemesSection({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang].themes;
  const isRtl = lang === 'ar';
  const [activeId, setActiveId] = useState(SIGNATURE_THEMES[0].id);
  const activeTheme = SIGNATURE_THEMES.find((th) => th.id === activeId) ?? SIGNATURE_THEMES[0];

  const renderThemeWaUrl = (name: string) =>
    buildWhatsAppUrl(
      isRtl
        ? `مرحباً لوكس فن إيفنتس! أعجبني ثيم "${name}" وأود الاستفسار عنه لمناسبتي.`
        : `Hello Lux Fun Events! I love the "${name}" signature theme and would like to inquire for my event.`
    );

  return (
    <section
      id="themes"
      className="relative bg-[#14192B] text-[#FBF6EA] py-20 sm:py-28 lg:py-32 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <EditorialReveal className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <p
            className={`text-xs text-[#E8CB78] mb-3 ${
              isRtl ? 'font-arabic text-base' : 'font-logo tracking-[0.28em] uppercase'
            }`}
          >
            {t.eyebrow}
          </p>
          <h2
            className="font-display text-[#FBF6EA] leading-[1.12]"
            style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.6rem)', textWrap: 'balance' }}
          >
            {t.titleStart}{' '}
            <span className="italic text-gold-foil">{t.titleAccent}</span>
          </h2>
          <CrownDivider tone="dark" />
        </EditorialReveal>

        {/* Desktop tabbed gallery */}
        <div className="hidden lg:block">
          <div
            role="tablist"
            aria-label="Signature celebration themes"
            className="flex items-center justify-center gap-2 border-b border-[#E8CB78]/20 pb-0 mb-12"
          >
            {SIGNATURE_THEMES.map((theme) => {
              const selected = theme.id === activeId;
              return (
                <button
                  key={theme.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveId(theme.id)}
                  className={`relative px-7 py-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected ? 'text-[#E8CB78]' : 'text-[#F3E9D2]/65 hover:text-[#FBF6EA]'
                  }`}
                >
                  <span className={isRtl ? 'font-arabic text-lg' : 'font-logo tracking-[0.14em] uppercase text-xs'}>
                    {isRtl ? theme.nameAr : theme.nameEn}
                  </span>
                  {selected && (
                    <motion.span
                      layoutId="activeThemeUnderline"
                      className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#9C7A27] via-[#E8CB78] to-[#B8923A]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTheme.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-12 gap-12 items-center"
            >
              <div className="col-span-7 relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 border border-[#E8CB78]/28 rounded-t-[180px] pointer-events-none"
                />
                <div data-cursor="view" className="relative rounded-t-[180px] overflow-hidden">
                  <SmartImage
                    src={activeTheme.image}
                    alt={isRtl ? activeTheme.nameAr : activeTheme.nameEn}
                    objectPosition={activeTheme.imagePosition}
                    style={{ filter: activeTheme.imageFilter }}
                    aspectClassName="aspect-[16/11]"
                  />
                </div>
              </div>

              <div className="col-span-5">
                <p className="text-xs text-[#E8CB78]/90 tracking-[0.16em] uppercase mb-3">
                  {isRtl ? activeTheme.moodAr : activeTheme.moodEn}
                </p>
                <h3 className="font-display text-5xl text-[#FBF6EA] mb-5 leading-tight">
                  {isRtl ? activeTheme.nameAr : activeTheme.nameEn}
                </h3>
                <p className="font-body font-light text-[#F3E9D2]/85 leading-relaxed mb-8">
                  {isRtl ? activeTheme.descriptionAr : activeTheme.descriptionEn}
                </p>

                {/* Color Palette Swatches */}
                <div className="mb-8">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#E8CB78] mb-3 font-logo">
                    {t.paletteLabel}
                  </p>
                  <div className="flex items-center gap-4">
                    {activeTheme.palette.map((hex, i) => (
                      <div key={hex} className="flex flex-col items-center gap-1.5">
                        <span
                          className="w-10 h-10 rounded-full border border-[#E8CB78]/40 shadow-inner"
                          style={{ backgroundColor: hex }}
                          aria-label={isRtl ? activeTheme.paletteLabelsAr[i] : activeTheme.paletteLabelsEn[i]}
                        />
                        <span className="text-[11px] text-[#F3E9D2]/70 whitespace-nowrap">
                          {isRtl ? activeTheme.paletteLabelsAr[i] : activeTheme.paletteLabelsEn[i]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <div className="border-t border-[#E8CB78]/20 pt-6 mb-8">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#E8CB78] mb-3 font-logo">
                    {t.highlightsLabel}
                  </p>
                  <ul className="space-y-2 text-sm text-[#F3E9D2]/85 font-light">
                    {(isRtl ? activeTheme.highlightsAr : activeTheme.highlightsEn).map((h) => (
                      <li key={h} className="flex items-center gap-3">
                        <span className="text-[#E8CB78]" aria-hidden="true">
                          ✦
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={renderThemeWaUrl(isRtl ? activeTheme.nameAr : activeTheme.nameEn)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(`theme_${activeTheme.id}`)}
                  className="bg-gold-foil text-[#14192B] inline-flex items-center gap-2.5 px-7 py-3.5 rounded-sm font-medium text-sm tracking-[0.06em] hover:brightness-105 transition-all whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.8} />
                  <span>{t.bookThemeBtn}</span>
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile & Tablet stacked list */}
        <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-6">
          {SIGNATURE_THEMES.map((theme) => (
            <article
              key={theme.id}
              className="bg-[#1B2238] border border-[#E8CB78]/25 overflow-hidden flex flex-col"
            >
              <SmartImage
                src={theme.image}
                alt={isRtl ? theme.nameAr : theme.nameEn}
                objectPosition={theme.imagePosition}
                style={{ filter: theme.imageFilter }}
                aspectClassName="aspect-[4/3]"
              />
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs text-[#E8CB78]/90 mb-1.5">
                  {isRtl ? theme.moodAr : theme.moodEn}
                </p>
                <h3 className="font-display text-3xl text-[#FBF6EA] mb-2.5">
                  {isRtl ? theme.nameAr : theme.nameEn}
                </h3>
                <p className="font-body font-light text-sm text-[#F3E9D2]/82 leading-relaxed mb-5 flex-1">
                  {isRtl ? theme.descriptionAr : theme.descriptionEn}
                </p>
                <div className="flex items-center gap-2 mb-5">
                  {theme.palette.map((hex) => (
                    <span
                      key={hex}
                      className="w-6 h-6 rounded-full border border-[#E8CB78]/40"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
                <a
                  href={renderThemeWaUrl(isRtl ? theme.nameAr : theme.nameEn)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(`theme_mobile_${theme.id}`)}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#E8CB78] border-b border-[#E8CB78]/50 pb-1 w-fit"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{t.bookThemeBtn}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  8. GALLERY — Horizontal scroll strip (desktop) + Masonry (mobile)         */
/*     Filterable categories + keyboard-navigable Lightbox                    */
/* -------------------------------------------------------------------------- */

export function GallerySection({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang].gallery;
  const isRtl = lang === 'ar';
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const trackWrapperRef = useRef<HTMLDivElement>(null);

  const filtered =
    filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  // Desktop scroll-linked horizontal glide when viewing >= 3 items
  const { scrollYProgress } = useScroll({
    target: trackWrapperRef,
    offset: ['start start', 'end end'],
  });
  const desktopX = useTransform(
    scrollYProgress,
    [0, 1],
    isRtl ? ['0%', '38%'] : ['0%', '-38%']
  );

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, filtered.length]);

  const activeLightboxItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <section
      id="gallery"
      className="relative bg-[#F3E9D2] border-y border-[#E7DCC3] py-20 sm:py-24 lg:py-0"
    >
      {/* Header & category filters */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 lg:pt-28 lg:pb-10">
        <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p
              className={`text-xs text-[#9C7A27] mb-3 ${
                isRtl ? 'font-arabic text-base' : 'font-logo tracking-[0.28em] uppercase'
              }`}
            >
              {t.eyebrow}
            </p>
            <h2
              className="font-display text-[#14192B] leading-[1.1]"
              style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.6rem)' }}
            >
              {t.titleStart} <span className="italic text-gold-foil-dark">{t.titleAccent}</span>
            </h2>
          </div>

          <div
            role="group"
            aria-label="Gallery category filter"
            className="flex flex-wrap items-center gap-1.5 bg-[#FBF6EA] border border-[#E7DCC3] p-1.5 rounded-sm"
          >
            {t.filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFilter(f.id as GalleryCategory);
                    setLightboxIdx(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#14192B] text-[#E8CB78]'
                      : 'text-[#6A6155] hover:text-[#14192B] hover:bg-[#F3E9D2]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </EditorialReveal>
      </div>

      {/* Desktop pinned horizontal scroll gallery strip */}
      <div
        ref={trackWrapperRef}
        className={`hidden lg:block relative ${filtered.length >= 4 ? 'h-[190vh]' : 'pb-24'}`}
      >
        <div
          className={`${
            filtered.length >= 4 ? 'sticky top-20 h-[calc(100vh-5rem)] flex flex-col justify-center overflow-hidden' : 'max-w-[1280px] mx-auto px-12'
          }`}
        >
          {filtered.length >= 4 && (
            <p className="text-xs text-[#6A6155] tracking-[0.12em] uppercase text-center mb-6">
              {t.dragHint}
            </p>
          )}
          <motion.div
            style={filtered.length >= 4 ? { x: desktopX } : undefined}
            className={`flex items-center gap-8 ${
              filtered.length >= 4 ? 'px-16 w-max' : 'flex-wrap justify-center'
            }`}
          >
            {filtered.map((item, idx) => {
              const title = isRtl ? item.titleAr : item.titleEn;
              const subtitle = isRtl ? item.subtitleAr : item.subtitleEn;
              const widthClass =
                item.aspect === 'wide' ? 'w-[460px]' : item.aspect === 'tall' ? 'w-[340px]' : 'w-[390px]';
              const aspectClass =
                item.aspect === 'wide'
                  ? 'aspect-[16/10]'
                  : item.aspect === 'tall'
                    ? 'aspect-[3/4]'
                    : 'aspect-square';

              return (
                <button
                  key={item.id}
                  type="button"
                  data-cursor="view"
                  onClick={() => setLightboxIdx(idx)}
                  className={`group text-start shrink-0 ${widthClass} cursor-pointer focus-visible:outline-[#9C7A27]`}
                >
                  <div className="relative overflow-hidden border border-[#E7DCC3] bg-[#FBF6EA] p-2.5 shadow-[0_18px_40px_rgba(20,25,43,0.08)]">
                    <SmartImage
                      src={item.image}
                      alt={isRtl ? item.altAr : item.altEn}
                      objectPosition={item.imagePosition}
                      style={item.imageFilter ? { filter: item.imageFilter } : undefined}
                      aspectClassName={aspectClass}
                      className="group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4 px-1">
                    <div>
                      <h3 className="font-display text-2xl text-[#14192B] leading-snug">
                        {title}
                      </h3>
                      <p className="text-xs text-[#6A6155] mt-0.5">{subtitle}</p>
                    </div>
                    <span className="text-[11px] font-logo tracking-[0.2em] uppercase text-[#9C7A27] shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                </button>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Mobile & Tablet vertical masonry grid */}
      <div className="lg:hidden max-w-[1280px] mx-auto px-5 sm:px-8 columns-1 sm:columns-2 gap-5 space-y-5">
        {filtered.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            className="break-inside-avoid block w-full text-start bg-[#FBF6EA] border border-[#E7DCC3] p-2.5 cursor-pointer"
          >
            <SmartImage
              src={item.image}
              alt={isRtl ? item.altAr : item.altEn}
              objectPosition={item.imagePosition}
              style={item.imageFilter ? { filter: item.imageFilter } : undefined}
              aspectClassName={item.aspect === 'tall' ? 'aspect-[3/4]' : item.aspect === 'wide' ? 'aspect-[16/10]' : 'aspect-square'}
            />
            <div className="pt-3 px-1 pb-1">
              <h3 className="font-display text-xl text-[#14192B]">
                {isRtl ? item.titleAr : item.titleEn}
              </h3>
              <p className="text-xs text-[#6A6155]">
                {isRtl ? item.subtitleAr : item.subtitleEn}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIdx !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={isRtl ? activeLightboxItem.titleAr : activeLightboxItem.titleEn}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[80] bg-[#0E1220]/94 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label={t.closeLabel}
              className="absolute top-5 end-5 w-11 h-11 rounded-full border border-[#E8CB78]/40 text-[#FBF6EA] flex items-center justify-center hover:bg-[#E8CB78] hover:text-[#14192B] transition-colors cursor-pointer z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length);
              }}
              aria-label={t.prevLabel}
              className="absolute start-3 sm:start-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-[#E8CB78]/40 bg-[#14192B]/60 text-[#FBF6EA] flex items-center justify-center hover:bg-[#E8CB78] hover:text-[#14192B] transition-colors cursor-pointer z-10"
            >
              <ChevronLeft className={`w-5 h-5 ${isRtl ? 'rotate-180' : ''}`} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx + 1) % filtered.length);
              }}
              aria-label={t.nextLabel}
              className="absolute end-3 sm:end-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-[#E8CB78]/40 bg-[#14192B]/60 text-[#FBF6EA] flex items-center justify-center hover:bg-[#E8CB78] hover:text-[#14192B] transition-colors cursor-pointer z-10"
            >
              <ChevronRight className={`w-5 h-5 ${isRtl ? 'rotate-180' : ''}`} />
            </button>

            <motion.div
              key={activeLightboxItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full flex flex-col items-center"
            >
              <img
                src={activeLightboxItem.image}
                alt={isRtl ? activeLightboxItem.altAr : activeLightboxItem.altEn}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto object-contain border border-[#E8CB78]/35 shadow-2xl"
              />
              <div className="mt-5 text-center">
                <h3 className="font-display text-2xl sm:text-3xl text-[#FBF6EA]">
                  {isRtl ? activeLightboxItem.titleAr : activeLightboxItem.titleEn}
                </h3>
                <p className="text-xs text-[#E8CB78] mt-1 tracking-wide">
                  {isRtl ? activeLightboxItem.subtitleAr : activeLightboxItem.subtitleEn}
                  <span className="mx-2 opacity-60">·</span>
                  <span className="tabular-nums">
                    {lightboxIdx + 1} / {filtered.length}
                  </span>
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
