/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Globe, Menu, MessageCircle, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  trackWhatsAppClick,
} from './config/siteConfig';
import { Language, TRANSLATIONS } from './config/translations';
import { LuxLogo } from './components/LuxLogo';
import { LuxuryCursor, ScrollProgressLine } from './components/LuxuryMotion';
import { HeroSection } from './components/HeroSection';
import {
  BrandStatementSection,
  GallerySection,
  ServicesSection,
  SignatureThemesSection,
} from './components/ShowcaseSections';
import { PlannerSection } from './components/PlannerSection';
import { InteractiveToolsSection } from './components/InteractiveTools';
import {
  ContactSection,
  FaqSection,
  FooterSection,
  HowItWorksSection,
  InstagramStripSection,
  PackagesSection,
  TestimonialsSection,
  WhyChooseUsSection,
} from './components/TrustAndContact';
import { WhatsAppWidget } from './components/WhatsAppWidget';

const LANG_STORAGE_KEY = 'luxfun_lang';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'ar' ? 'ar' : 'en';
  });
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [plannerDate, setPlannerDate] = useState('');

  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  // Sync HTML dir/lang and localStorage
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  }, [lang]);

  // Lenis smooth scrolling on native body scroll (respects prefers-reduced-motion)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Track navbar frosted-glass state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpWithDate = (date: string) => {
    setPlannerDate(date);
    scrollToSection('planner');
  };

  const navLinks = [
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'themes', label: t.nav.themes },
    { id: 'planner', label: t.nav.planner },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'contact', label: t.nav.contact },
  ];

  const headerWaHref = buildWhatsAppUrl(t.whatsappWidget.defaultMessage);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full bg-[#FBF6EA] text-[#14192B] relative">
        {/* Subtle luxury film grain overlay */}
        <div className="film-grain" aria-hidden="true" />

        {/* Thin scroll-progress gold hairline */}
        <ScrollProgressLine />

        {/* Custom soft circular desktop cursor */}
        <LuxuryCursor viewLabel={t.gallery.viewLabel} />

        {/* 1. Sticky ivory navbar turning frosted-glass on scroll */}
        <header
          className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
            scrolled
              ? 'bg-[#FBF6EA]/88 backdrop-blur-md border-b border-[#E7DCC3] shadow-[0_6px_24px_rgba(20,25,43,0.06)]'
              : 'bg-[#FBF6EA]/95 border-b border-[#E7DCC3]/70'
          }`}
        >
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 h-[72px] sm:h-[78px] flex items-center justify-between gap-4">
            {/* Emblem & wordmark */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('hero');
              }}
              className="shrink-0 focus-visible:outline-[#9C7A27]"
              aria-label="Lux Fun Events Home"
            >
              <LuxLogo variant="compact" tone="ivory-bg" />
            </a>

            {/* Desktop navigation links */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-6 xl:gap-8"
            >
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className="text-[13px] font-medium text-[#14192B]/85 hover:text-[#9C7A27] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:bottom-0 after:start-0 after:h-px after:w-0 hover:after:w-full after:bg-[#B8923A] after:transition-all"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right controls: EN/العربية toggle + Book on WhatsApp + mobile menu */}
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
                aria-label="Toggle language between English and Arabic"
                className="inline-flex items-center gap-1.5 border border-[#D8CAAF] bg-[#FBF6EA] hover:border-[#9C7A27] text-[#14192B] px-3 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Globe className="w-3.5 h-3.5 text-[#9C7A27]" strokeWidth={1.6} />
                <span className={lang === 'en' ? 'font-arabic text-sm leading-none' : 'font-logo tracking-[0.12em]'}>
                  {t.nav.langToggle}
                </span>
              </button>

              <a
                href={headerWaHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('navbar_cta')}
                className="hidden sm:inline-flex items-center gap-2 bg-gold-foil text-[#14192B] font-medium text-xs px-4 py-2.5 rounded-sm hover:brightness-105 transition-all whitespace-nowrap shrink-0 shadow-[0_6px_18px_rgba(184,146,58,0.22)]"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
                <span>{t.nav.bookWa}</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#D8CAAF] text-[#14192B] rounded-sm hover:border-[#9C7A27] cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile dropdown navigation drawer (no bottom bar) */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                aria-label="Mobile navigation"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="lg:hidden overflow-hidden bg-[#FBF6EA] border-b border-[#E7DCC3]"
              >
                <div className="px-5 py-5 flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.id);
                      }}
                      className="py-3 text-base font-display text-[#14192B] border-b border-[#E7DCC3]/70 hover:text-[#9C7A27] transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                  <a
                    href={headerWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      trackWhatsAppClick('mobile_menu_cta');
                    }}
                    className="mt-4 bg-gold-foil text-[#14192B] inline-flex items-center justify-center gap-2 py-3.5 text-sm font-medium rounded-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.nav.bookWa}</span>
                  </a>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        {/* Main Semantic Content (exact requested section order) */}
        <main dir={isRtl ? 'rtl' : 'ltr'}>
          {/* 2 & 3. Hero + Occasions Marquee */}
          <HeroSection lang={lang} onPlanClick={() => scrollToSection('planner')} />

          {/* 4. Brand Statement */}
          <BrandStatementSection lang={lang} />

          {/* 5. Services Bento Grid */}
          <ServicesSection lang={lang} />

          {/* 6. Signature Themes */}
          <SignatureThemesSection lang={lang} />

          {/* 7. Plan My Party 5-Step Inline Planner */}
          <PlannerSection lang={lang} prefilledDate={plannerDate} />

          {/* 8. Theme Gallery (Pinned Horizontal Scroll on Desktop, Masonry on Mobile) */}
          <GallerySection lang={lang} />

          {/* 9. Before/After Slider & Birthday Countdown */}
          <InteractiveToolsSection
            lang={lang}
            onJumpToPlannerWithDate={handleJumpWithDate}
          />

          {/* 10. Why Choose Us */}
          <WhyChooseUsSection lang={lang} />

          {/* 11. Celebration Packages */}
          <PackagesSection lang={lang} />

          {/* 12. How It Works */}
          <HowItWorksSection lang={lang} />

          {/* 13. Testimonials Carousel */}
          <TestimonialsSection lang={lang} />

          {/* 14. FAQ Accordion */}
          <FaqSection lang={lang} />

          {/* Instagram Strip */}
          <InstagramStripSection lang={lang} />

          {/* 15. Contact, QR Code & Embedded Map */}
          <ContactSection lang={lang} />
        </main>

        {/* 16. Midnight Navy Footer */}
        <FooterSection lang={lang} />

        {/* Persistent Floating WhatsApp Button + Dismissible 3s Chat Bubble */}
        <WhatsAppWidget lang={lang} />
      </div>
    </MotionConfig>
  );
}
