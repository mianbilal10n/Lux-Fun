import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import QRCode from 'qrcode';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  INSTAGRAM_TILES,
  PACKAGES,
  SITE_CONFIG,
  TESTIMONIALS,
  buildCallUrl,
  buildWhatsAppUrl,
  isConfiguredValue,
  trackWhatsAppClick,
} from '../config/siteConfig';
import { Language, TRANSLATIONS } from '../config/translations';
import { CornerOrnament, CrownDivider, LuxLogo } from './LuxLogo';
import { EditorialReveal, FloatingBalloons } from './LuxuryMotion';
import { SmartImage } from './SmartImage';

/* -------------------------------------------------------------------------- */
/*  10. WHY CHOOSE US (Non-numeric trust grid)                                */
/* -------------------------------------------------------------------------- */

export function WhyChooseUsSection({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang].whyUs;
  const isRtl = lang === 'ar';

  return (
    <section className="relative bg-[#F3E9D2] border-y border-[#E7DCC3] py-20 sm:py-28">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <EditorialReveal className="text-center max-w-2xl mx-auto mb-14">
          <p
            className={`text-xs text-[#9C7A27] mb-3 ${
              isRtl ? 'font-arabic text-base' : 'font-logo tracking-[0.28em] uppercase'
            }`}
          >
            {t.eyebrow}
          </p>
          <h2
            className="font-display text-[#14192B] leading-[1.12]"
            style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.6rem)' }}
          >
            {t.titleStart} <span className="italic text-gold-foil-dark">{t.titleAccent}</span>
          </h2>
          <CrownDivider />
        </EditorialReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E7DCC3] border border-[#E7DCC3]">
          {t.items.map((item, idx) => (
            <EditorialReveal
              key={item.number}
              delay={idx * 0.06}
              className="bg-[#FBF6EA] p-8 sm:p-9 flex flex-col"
            >
              <span className="font-logo text-xs tracking-[0.24em] text-[#9C7A27] mb-6 tabular-nums">
                {item.number}
              </span>
              <h3 className="font-display text-2xl sm:text-[26px] text-[#14192B] mb-3 leading-snug">
                {item.title}
              </h3>
              <p className="font-body font-light text-sm text-[#6A6155] leading-relaxed">
                {item.desc}
              </p>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  11. PACKAGES — 3 tiers, Golden Glam highlighted, no prices                */
/* -------------------------------------------------------------------------- */

export function PackagesSection({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang].packages;
  const isRtl = lang === 'ar';

  return (
    <section id="packages" className="relative bg-[#FBF6EA] py-20 sm:py-28 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <EditorialReveal className="text-center max-w-2xl mx-auto mb-14 lg:mb-16">
          <p
            className={`text-xs text-[#9C7A27] mb-3 ${
              isRtl ? 'font-arabic text-base' : 'font-logo tracking-[0.28em] uppercase'
            }`}
          >
            {t.eyebrow}
          </p>
          <h2
            className="font-display text-[#14192B] leading-[1.12]"
            style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.6rem)' }}
          >
            {t.titleStart} <span className="italic text-gold-foil-dark">{t.titleAccent}</span>
          </h2>
          <CrownDivider />
          <p className="font-body font-light text-sm sm:text-base text-[#6A6155] leading-relaxed">
            {t.subtitle}
          </p>
        </EditorialReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {PACKAGES.map((pkg, idx) => {
            const name = isRtl ? pkg.nameAr : pkg.nameEn;
            const subtitle = isRtl ? pkg.subtitleAr : pkg.subtitleEn;
            const features = isRtl ? pkg.featuresAr : pkg.featuresEn;
            const waHref = buildWhatsAppUrl(isRtl ? pkg.waMessageAr : pkg.waMessageEn);

            return (
              <EditorialReveal key={pkg.id} delay={idx * 0.08} className="flex">
                <article
                  className={`relative w-full flex flex-col p-8 sm:p-10 transition-shadow ${
                    pkg.featured
                      ? 'bg-[#14192B] text-[#FBF6EA] border border-[#E8CB78]/60 shadow-[0_26px_64px_rgba(20,25,43,0.22)] lg:-my-3'
                      : 'bg-[#F3E9D2]/65 text-[#14192B] border border-[#E7DCC3] hover:shadow-[0_18px_40px_rgba(20,25,43,0.08)]'
                  }`}
                >
                  {pkg.featured && (
                    <>
                      <CornerOrnament position="tl" />
                      <CornerOrnament position="tr" />
                      <CornerOrnament position="bl" />
                      <CornerOrnament position="br" />
                      <p className="font-logo text-[10px] tracking-[0.26em] uppercase text-[#E8CB78] mb-3">
                        ✦ {t.signatureBadge}
                      </p>
                    </>
                  )}
                  <h3
                    className={`font-display text-3xl sm:text-4xl leading-tight mb-3 ${
                      pkg.featured ? 'text-gold-foil' : 'text-[#14192B]'
                    }`}
                  >
                    {name}
                  </h3>
                  <p
                    className={`font-body font-light text-sm leading-relaxed mb-7 pb-7 border-b ${
                      pkg.featured
                        ? 'text-[#F3E9D2]/80 border-[#E8CB78]/20'
                        : 'text-[#6A6155] border-[#E7DCC3]'
                    }`}
                  >
                    {subtitle}
                  </p>

                  <ul className="space-y-3.5 text-sm font-light flex-1 mb-9">
                    {features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            pkg.featured ? 'text-[#E8CB78]' : 'text-[#9C7A27]'
                          }`}
                          strokeWidth={1.8}
                        />
                        <span className={pkg.featured ? 'text-[#F3E9D2]/90' : 'text-[#14192B]/88'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick(`package_${pkg.id}`)}
                    className={`inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-6 text-xs sm:text-sm font-medium rounded-sm transition-all whitespace-nowrap ${
                      pkg.featured
                        ? 'bg-gold-foil text-[#14192B] hover:brightness-105'
                        : 'border border-[#14192B] text-[#14192B] hover:bg-[#14192B] hover:text-[#E8CB78]'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.7} />
                    <span>{t.cta}</span>
                  </a>
                </article>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  12. HOW IT WORKS — 4 steps connected by scroll-drawn gold ribbon          */
/* -------------------------------------------------------------------------- */

export function HowItWorksSection({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang].howItWorks;
  const isRtl = lang === 'ar';
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.75', 'end 0.5'],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={ref}
      className="relative bg-[#14192B] text-[#FBF6EA] py-20 sm:py-28 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <EditorialReveal className="text-center max-w-2xl mx-auto mb-16">
          <p
            className={`text-xs text-[#E8CB78] mb-3 ${
              isRtl ? 'font-arabic text-base' : 'font-logo tracking-[0.28em] uppercase'
            }`}
          >
            {t.eyebrow}
          </p>
          <h2
            className="font-display text-[#FBF6EA] leading-[1.12]"
            style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.6rem)' }}
          >
            {t.titleStart} <span className="italic text-gold-foil">{t.titleAccent}</span>
          </h2>
          <CrownDivider tone="dark" />
        </EditorialReveal>

        <div className="relative">
          {/* Animated gold ribbon connecting steps on desktop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 80"
            preserveAspectRatio="none"
            className="hidden lg:block w-full h-14 absolute top-3 inset-x-0 pointer-events-none"
          >
            <path
              d="M60 40 C 260 5, 420 75, 600 40 C 780 5, 940 75, 1140 40"
              stroke="rgba(232,203,120,0.16)"
              strokeWidth="1.5"
              fill="none"
            />
            <motion.path
              d="M60 40 C 260 5, 420 75, 600 40 C 780 5, 940 75, 1140 40"
              stroke="url(#goldRibbon)"
              strokeWidth="2.2"
              fill="none"
              style={{ pathLength }}
            />
            <defs>
              <linearGradient id="goldRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9C7A27" />
                <stop offset="50%" stopColor="#E8CB78" />
                <stop offset="100%" stopColor="#B8923A" />
              </linearGradient>
            </defs>
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 relative z-10">
            {t.steps.map((step, idx) => (
              <EditorialReveal key={step.number} delay={idx * 0.08} className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full border border-[#E8CB78]/65 bg-[#14192B] flex items-center justify-center shadow-[0_0_24px_rgba(232,203,120,0.14)]">
                  <span className="font-logo text-base text-[#E8CB78] tracking-[0.14em] tabular-nums">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-[28px] text-[#FBF6EA] mb-3">
                  {step.title}
                </h3>
                <p className="font-body font-light text-sm text-[#F3E9D2]/78 leading-relaxed max-w-xs mx-auto">
                  {step.desc}
                </p>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  13. TESTIMONIALS — Large-quote carousel with editable placeholders        */
/* -------------------------------------------------------------------------- */

export function TestimonialsSection({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang].testimonials;
  const isRtl = lang === 'ar';
  const [idx, setIdx] = useState(0);
  const current = TESTIMONIALS[idx];

  return (
    <section className="relative bg-[#FBF6EA] py-20 sm:py-28">
      <div className="max-w-[980px] mx-auto px-5 sm:px-8 text-center">
        <p
          className={`text-xs text-[#9C7A27] mb-3 ${
            isRtl ? 'font-arabic text-base' : 'font-logo tracking-[0.28em] uppercase'
          }`}
        >
          {t.eyebrow}
        </p>
        <h2
          className="font-display text-[#14192B] leading-[1.12] mb-2"
          style={{ fontSize: 'clamp(2.1rem, 4vw, 3.3rem)' }}
        >
          {t.titleStart} <span className="italic text-gold-foil-dark">{t.titleAccent}</span>
        </h2>
        <CrownDivider />

        <div className="relative mt-10 min-h-[200px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <p
                className="font-display italic text-[#14192B] leading-[1.35]"
                style={{ fontSize: 'clamp(1.45rem, 2.9vw, 2.3rem)', textWrap: 'balance' }}
              >
                “{isRtl ? current.quoteAr : current.quoteEn}”
              </p>
              <footer className="space-y-1">
                <p className="font-logo text-xs tracking-[0.22em] uppercase text-[#9C7A27]">
                  {isRtl ? current.authorAr : current.authorEn}
                </p>
                <p className="text-xs text-[#6A6155]">
                  {isRtl ? current.occasionAr : current.occasionEn}
                </p>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setIdx((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
            aria-label={t.prev}
            className="w-11 h-11 rounded-full border border-[#B8923A]/55 text-[#14192B] hover:bg-[#14192B] hover:text-[#E8CB78] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
          </button>
          <span className="text-xs text-[#6A6155] tabular-nums">
            {idx + 1} / {TESTIMONIALS.length}
          </span>
          <button
            type="button"
            onClick={() => setIdx((p) => (p + 1) % TESTIMONIALS.length)}
            aria-label={t.next}
            className="w-11 h-11 rounded-full border border-[#B8923A]/55 text-[#14192B] hover:bg-[#14192B] hover:text-[#E8CB78] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
          </button>
        </div>
        <p className="text-[11px] text-[#6A6155]/80 mt-6">{t.placeholderNote}</p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  14. FAQ ACCORDION                                                         */
/* -------------------------------------------------------------------------- */

export function FaqSection({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang].faq;
  const isRtl = lang === 'ar';
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="relative bg-[#F3E9D2] border-y border-[#E7DCC3] py-20 sm:py-28"
    >
      <div className="max-w-[900px] mx-auto px-5 sm:px-8">
        <EditorialReveal className="text-center mb-12">
          <p
            className={`text-xs text-[#9C7A27] mb-3 ${
              isRtl ? 'font-arabic text-base' : 'font-logo tracking-[0.28em] uppercase'
            }`}
          >
            {t.eyebrow}
          </p>
          <h2
            className="font-display text-[#14192B] leading-[1.12]"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.3rem)' }}
          >
            {t.titleStart} <span className="italic text-gold-foil-dark">{t.titleAccent}</span>
          </h2>
          <CrownDivider />
        </EditorialReveal>

        <div className="border-t border-[#D8CAAF]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="border-b border-[#D8CAAF]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full py-6 flex items-center justify-between gap-6 text-start cursor-pointer group"
                >
                  <span className="font-display text-xl sm:text-2xl text-[#14192B] group-hover:text-[#9C7A27] transition-colors">
                    {isRtl ? item.questionAr : item.questionEn}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="w-8 h-8 rounded-full border border-[#B8923A]/50 flex items-center justify-center text-[#9C7A27] shrink-0"
                  >
                    <Plus className="w-4 h-4" strokeWidth={1.6} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pe-12 font-body font-light text-sm sm:text-[15px] text-[#6A6155] leading-relaxed">
                        {isRtl ? item.answerAr : item.answerEn}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  INSTAGRAM STRIP                                                           */
/* -------------------------------------------------------------------------- */

export function InstagramStripSection({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang].instagram;
  const isRtl = lang === 'ar';

  return (
    <section className="relative bg-[#FBF6EA] py-20 sm:py-24">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p
              className={`text-xs text-[#9C7A27] mb-2 ${
                isRtl ? 'font-arabic text-base' : 'font-logo tracking-[0.28em] uppercase'
              }`}
            >
              {t.eyebrow}
            </p>
            <h2
              className="font-display text-[#14192B] leading-[1.12]"
              style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.8rem)' }}
            >
              {t.titleStart} <span className="italic text-gold-foil-dark">{t.titleAccent}</span>
            </h2>
          </div>

          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 border border-[#B8923A] text-[#14192B] hover:bg-[#14192B] hover:text-[#E8CB78] px-6 py-3 text-xs font-medium tracking-[0.08em] rounded-sm transition-colors w-fit whitespace-nowrap"
          >
            <Instagram className="w-4 h-4" strokeWidth={1.6} />
            <span>{t.cta}</span>
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {INSTAGRAM_TILES.map((tile) => (
            <a
              key={tile.id}
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="view"
              className="group relative overflow-hidden border border-[#E7DCC3] block"
            >
              <SmartImage
                src={tile.image}
                alt={isRtl ? tile.captionAr : tile.captionEn}
                objectPosition={tile.position}
                aspectClassName="aspect-square"
                className="group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[#14192B]/0 group-hover:bg-[#14192B]/45 transition-colors flex items-center justify-center">
                <Instagram className="w-6 h-6 text-[#FBF6EA] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </a>
          ))}
        </div>
        <p className="text-[11px] text-[#6A6155]/80 mt-4">{t.placeholderNote}</p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  15. CONTACT — Phone, Copy Toast, QR Code (desktop), Hours, Map            */
/* -------------------------------------------------------------------------- */

export function ContactSection({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang].contact;
  const isRtl = lang === 'ar';
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const waDefaultMsg = TRANSLATIONS[lang].whatsappWidget.defaultMessage;
  const waHref = buildWhatsAppUrl(waDefaultMsg);
  const showAddress = isConfiguredValue(SITE_CONFIG.address);
  const activeHours = SITE_CONFIG.openingHours.filter((h) => isConfiguredValue(h.hours));

  useEffect(() => {
    QRCode.toDataURL(waHref, {
      width: 220,
      margin: 1,
      color: {
        dark: '#14192B',
        light: '#FBF6EA',
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch(() => setQrDataUrl(''));
  }, [waHref]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2600);
  };

  const copyText = async (text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    showToast(msg);
  };

  return (
    <section
      id="contact"
      className="relative bg-[#F3E9D2] border-t border-[#E7DCC3] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <EditorialReveal className="text-center max-w-2xl mx-auto mb-14 lg:mb-16">
          <p
            className={`text-xs text-[#9C7A27] mb-3 ${
              isRtl ? 'font-arabic text-base' : 'font-logo tracking-[0.28em] uppercase'
            }`}
          >
            {t.eyebrow}
          </p>
          <h2
            className="font-display text-[#14192B] leading-[1.12]"
            style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.6rem)' }}
          >
            {t.titleStart} <span className="italic text-gold-foil-dark">{t.titleAccent}</span>
          </h2>
          <CrownDivider />
          <p className="font-body font-light text-sm sm:text-base text-[#6A6155] leading-relaxed">
            {t.subtitle}
          </p>
        </EditorialReveal>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details + QR */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative bg-[#FBF6EA] border border-[#E7DCC3] p-7 sm:p-9 space-y-6">
              <CornerOrnament position="tr" />
              <div>
                <p className="font-logo text-[11px] tracking-[0.22em] uppercase text-[#9C7A27] mb-2">
                  {t.phoneLabel}
                </p>
                <p
                  dir="ltr"
                  className="font-display text-3xl sm:text-4xl text-[#14192B] tabular-nums"
                >
                  {SITE_CONFIG.displayPhone}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => copyText(SITE_CONFIG.displayPhone, t.copiedNumber)}
                    className="inline-flex items-center gap-2 border border-[#D8CAAF] bg-[#F3E9D2]/60 hover:border-[#9C7A27] text-[#14192B] px-4 py-2.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t.copyNumber}</span>
                  </button>
                  <a
                    href={buildCallUrl()}
                    className="inline-flex items-center gap-2 border border-[#D8CAAF] bg-[#F3E9D2]/60 hover:border-[#9C7A27] text-[#14192B] px-4 py-2.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{t.callNow}</span>
                  </a>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E7DCC3]">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('contact_primary')}
                  className="bg-gold-foil text-[#14192B] w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm font-semibold rounded-sm hover:brightness-105 transition-all"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.9} />
                  <span>{t.chatWa}</span>
                </a>
              </div>

              {/* Location & Opening Hours */}
              <div className="pt-5 border-t border-[#E7DCC3] space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#9C7A27] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#14192B]">
                      {isRtl ? SITE_CONFIG.cityAr : SITE_CONFIG.cityEn}
                    </p>
                    {showAddress && (
                      <div className="mt-1 space-y-2">
                        <p className="text-[#6A6155] text-xs">{SITE_CONFIG.address}</p>
                        <button
                          type="button"
                          onClick={() => copyText(SITE_CONFIG.address, t.copiedAddress)}
                          className="inline-flex items-center gap-1.5 text-xs text-[#9C7A27] underline underline-offset-4 cursor-pointer"
                        >
                          <Copy className="w-3 h-3" />
                          <span>{t.copyAddress}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {activeHours.length > 0 && (
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#9C7A27] shrink-0 mt-1" />
                    <div className="w-full">
                      <p className="font-medium text-[#14192B] mb-1.5">{t.hoursTitle}</p>
                      <ul className="space-y-1 text-xs text-[#6A6155]">
                        {activeHours.map((entry) => (
                          <li key={entry.dayEn} className="flex justify-between gap-4">
                            <span>{isRtl ? entry.dayAr : entry.dayEn}</span>
                            <span dir="ltr" className="tabular-nums font-medium text-[#14192B]">
                              {entry.hours}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={SITE_CONFIG.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14192B] border-b border-[#B8923A] pb-0.5 hover:text-[#9C7A27] transition-colors"
                  >
                    <span>{t.directions}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14192B] border-b border-[#B8923A] pb-0.5 hover:text-[#9C7A27] transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>{SITE_CONFIG.instagramHandle}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* QR Code Block — hidden on mobile as requested */}
            <div className="hidden md:flex items-center gap-6 bg-[#FBF6EA] border border-[#E7DCC3] p-6">
              {qrDataUrl && (
                <img
                  src={qrDataUrl}
                  alt="QR code to chat with Lux Fun Events on WhatsApp"
                  className="w-28 h-28 shrink-0 border border-[#E7DCC3] p-1 bg-[#FBF6EA]"
                />
              )}
              <div>
                <p className="font-display text-2xl text-[#14192B] leading-tight mb-1.5">
                  {t.qrTitle}
                </p>
                <p className="text-xs text-[#6A6155] leading-relaxed">{t.qrHint}</p>
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[380px] lg:min-h-full bg-[#EFE4CC] border border-[#E7DCC3] overflow-hidden shadow-[0_18px_46px_rgba(20,25,43,0.08)]">
              <iframe
                title="Lux Fun Events location map in Al Ain, UAE"
                src={SITE_CONFIG.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[380px] border-0 grayscale-[18%] contrast-[1.03]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Transient toast notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[85] bg-[#14192B] text-[#E8CB78] border border-[#E8CB78]/45 px-5 py-2.5 text-xs font-medium rounded-sm shadow-xl"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  16. FOOTER — Midnight Navy, Giant Outlined Wordmark, Floating Balloons    */
/* -------------------------------------------------------------------------- */

export function FooterSection({ lang }: { lang: Language }) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';
  const waHref = buildWhatsAppUrl(t.whatsappWidget.defaultMessage);

  const navItems = [
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#themes', label: t.nav.themes },
    { href: '#planner', label: t.nav.planner },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <footer className="relative bg-[#0E1220] text-[#FBF6EA] pt-20 pb-10 overflow-hidden border-t border-[#E8CB78]/20">
      <FloatingBalloons density="footer" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#E8CB78]/16">
          <div className="md:col-span-5 space-y-4">
            <LuxLogo variant="emblem" tone="navy-bg" className="max-w-[190px]" />
            <p className="font-arabic text-xl text-[#E8CB78]" dir="rtl">
              {SITE_CONFIG.taglineAr}
            </p>
            <p className="font-body font-light text-sm text-[#F3E9D2]/72 max-w-sm leading-relaxed">
              {isRtl ? SITE_CONFIG.cityAr : SITE_CONFIG.cityEn}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-logo text-[11px] tracking-[0.26em] uppercase text-[#E8CB78] mb-5">
              {t.footer.quickLinks}
            </p>
            <ul className="space-y-3 text-sm text-[#F3E9D2]/80">
              {navItems.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#E8CB78] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <p className="font-logo text-[11px] tracking-[0.26em] uppercase text-[#E8CB78] mb-5">
              {t.footer.contactHeading}
            </p>
            <a
              href={buildCallUrl()}
              dir="ltr"
              className="block font-display text-2xl text-[#FBF6EA] hover:text-[#E8CB78] transition-colors tabular-nums"
            >
              {SITE_CONFIG.displayPhone}
            </a>
            <div className="flex flex-wrap gap-4 pt-1">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('footer_link')}
                className="inline-flex items-center gap-2 text-xs text-[#E8CB78] border-b border-[#E8CB78]/40 pb-0.5 hover:border-[#E8CB78]"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-[#F3E9D2]/80 border-b border-[#F3E9D2]/30 pb-0.5 hover:text-[#E8CB78] hover:border-[#E8CB78]"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>{SITE_CONFIG.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Giant outlined wordmark */}
        <div className="py-10 sm:py-14 text-center select-none overflow-hidden" aria-hidden="true">
          <p
            className="font-logo font-semibold text-outline-gold-navy leading-none tracking-[0.14em] whitespace-nowrap"
            style={{ fontSize: 'clamp(2.6rem, 9.5vw, 8.2rem)' }}
          >
            LUX FUN EVENTS
          </p>
        </div>

        {/* Closing Arabic blessing & copyright */}
        <div className="pt-6 border-t border-[#E8CB78]/14 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start">
          <div>
            <p className="font-arabic text-xl text-[#E8CB78]" dir="rtl">
              {t.footer.blessing}
            </p>
            <p className="text-[11px] text-[#F3E9D2]/55">{t.footer.blessingSub}</p>
          </div>
          <p className="text-xs text-[#F3E9D2]/60 tabular-nums">
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
