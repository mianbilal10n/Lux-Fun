import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Download,
  MessageCircle,
} from 'lucide-react';
import {
  SIGNATURE_THEMES,
  buildWhatsAppUrl,
  trackWhatsAppClick,
} from '../config/siteConfig';
import { Language, TRANSLATIONS } from '../config/translations';
import { downloadSaveTheDateIcs } from '../utils/ics';
import { CornerOrnament, CrownDivider } from './LuxLogo';
import { EditorialReveal } from './LuxuryMotion';
import { SmartImage } from './SmartImage';

interface PlannerSectionProps {
  lang: Language;
  prefilledDate: string;
}

export function PlannerSection({ lang, prefilledDate }: PlannerSectionProps) {
  const t = TRANSLATIONS[lang].planner;
  const isRtl = lang === 'ar';

  const [step, setStep] = useState(0); // 0..4
  const [occasion, setOccasion] = useState<string>('Birthday');
  const [date, setDate] = useState<string>(prefilledDate || '');
  const [guests, setGuests] = useState<string>('50 – 100 guests');
  const [themeId, setThemeId] = useState<string>(SIGNATURE_THEMES[0].id);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [icsToast, setIcsToast] = useState(false);

  // Sync date if Birthday Countdown jumps here with a chosen date
  useEffect(() => {
    if (prefilledDate) {
      setDate(prefilledDate);
    }
  }, [prefilledDate]);

  const selectedTheme =
    SIGNATURE_THEMES.find((th) => th.id === themeId) ?? SIGNATURE_THEMES[0];
  const occasionLabel =
    t.occasions.find((o) => o.id === occasion)?.label ?? occasion;
  const guestLabel =
    t.guestRanges.find((g) => g.id === guests)?.label ?? guests;

  const progressPct = ((step + 1) / 5) * 100;

  const buildSummaryMessage = () => {
    const themeName = isRtl ? selectedTheme.nameAr : selectedTheme.nameEn;
    if (isRtl) {
      return [
        t.waIntro,
        `• المناسبة: ${occasionLabel}`,
        `• التاريخ المفضل: ${date || 'مرن / غير محدد'}`,
        `• عدد الضيوف: ${guestLabel}`,
        `• الثيم المقترح: ${themeName}`,
        `• الاسم: ${name.trim()}`,
        phone.trim() ? `• الهاتف: ${phone.trim()}` : '',
        notes.trim() ? `• ملاحظات إضافية: ${notes.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }
    return [
      t.waIntro,
      `• Occasion: ${occasionLabel}`,
      `• Preferred Date: ${date || 'Flexible / TBD'}`,
      `• Guest Count: ${guestLabel}`,
      `• Theme Mood: ${themeName}`,
      `• Name: ${name.trim()}`,
      phone.trim() ? `• Phone: ${phone.trim()}` : '',
      notes.trim() ? `• Notes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSaveDate = () => {
    if (!date) return;
    downloadSaveTheDateIcs({
      dateStr: date,
      title: `Lux Fun Events — ${occasionLabel}`,
      description: `Celebration planning inquiry with Lux Fun Events (Theme: ${
        isRtl ? selectedTheme.nameAr : selectedTheme.nameEn
      }, Guests: ${guestLabel}). WhatsApp: +971 52 188 3506`,
    });
    setIcsToast(true);
    window.setTimeout(() => setIcsToast(false), 3000);
  };

  const todayIso = new Date().toISOString().split('T')[0];

  return (
    <section
      id="planner"
      className="relative bg-[#FBF6EA] py-20 sm:py-28 lg:py-32 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <EditorialReveal className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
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

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Interactive 5-step inline planner card */}
          <div className="lg:col-span-8 relative bg-[#F3E9D2]/65 border border-[#E7DCC3] p-6 sm:p-9 lg:p-11">
            <CornerOrnament position="tl" />
            <CornerOrnament position="tr" />
            <CornerOrnament position="bl" />
            <CornerOrnament position="br" />

            {/* Step indicators */}
            <div className="mb-8">
              <div className="flex items-center justify-between text-xs text-[#6A6155] mb-3">
                <span className="font-logo tracking-[0.18em] uppercase text-[#9C7A27] tabular-nums">
                  {t.stepLabel} {step + 1} {t.ofLabel} 5
                </span>
                <span className="font-medium text-[#14192B]">{t.steps[step]}</span>
              </div>

              {/* Thin progress bar */}
              <div className="h-[3px] w-full bg-[#E7DCC3] overflow-hidden rounded-full">
                <motion.div
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-gradient-to-r from-[#9C7A27] via-[#E8CB78] to-[#B8923A]"
                />
              </div>

              {/* Clickable step rail */}
              <div className="hidden sm:grid grid-cols-5 gap-2 mt-4">
                {t.steps.map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setStep(idx)}
                    className={`flex items-center gap-2 text-start text-xs transition-colors cursor-pointer ${
                      idx === step
                        ? 'text-[#14192B] font-medium'
                        : idx < step
                          ? 'text-[#9C7A27]'
                          : 'text-[#6A6155]/70'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] border shrink-0 tabular-nums ${
                        idx < step
                          ? 'bg-[#9C7A27] border-[#9C7A27] text-[#FBF6EA]'
                          : idx === step
                            ? 'border-[#14192B] text-[#14192B]'
                            : 'border-[#CBBDA0] text-[#6A6155]'
                      }`}
                    >
                      {idx < step ? <Check className="w-3 h-3" /> : idx + 1}
                    </span>
                    <span className="truncate">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step content */}
            <div className="min-h-[290px]">
              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div
                    key="step-0"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="font-display text-2xl sm:text-3xl text-[#14192B] mb-6">
                      {isRtl ? 'ما هي المناسبة التي تخططون لها؟' : 'What are we celebrating?'}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                      {t.occasions.map((item) => {
                        const selected = occasion === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setOccasion(item.id)}
                            className={`px-5 py-4 text-start border transition-all cursor-pointer rounded-sm flex items-center justify-between gap-2 ${
                              selected
                                ? 'bg-[#14192B] border-[#14192B] text-[#E8CB78]'
                                : 'bg-[#FBF6EA] border-[#E7DCC3] text-[#14192B] hover:border-[#B8923A]'
                            }`}
                          >
                            <span className="font-medium text-sm">{item.label}</span>
                            {selected && <Check className="w-4 h-4 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="font-display text-2xl sm:text-3xl text-[#14192B] mb-2">
                      {t.datePrompt}
                    </h3>
                    <p className="text-sm text-[#6A6155] mb-6">{t.dateHint}</p>

                    <div className="max-w-md space-y-5">
                      <label className="block">
                        <span className="sr-only">{t.datePrompt}</span>
                        <div className="relative">
                          <Calendar className="w-4 h-4 text-[#9C7A27] absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none" />
                          <input
                            type="date"
                            min={todayIso}
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full bg-[#FBF6EA] border border-[#D7C9AA] focus:border-[#9C7A27] rounded-sm ps-11 pe-4 py-3.5 text-sm text-[#14192B] tabular-nums"
                          />
                        </div>
                      </label>

                      {date && (
                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={handleSaveDate}
                            className="inline-flex items-center gap-2 border border-[#B8923A] text-[#14192B] bg-[#FBF6EA] hover:bg-[#14192B] hover:text-[#E8CB78] px-4 py-2.5 text-xs font-medium rounded-sm transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>{t.saveDate}</span>
                          </button>
                          {icsToast && (
                            <span className="text-xs text-[#9C7A27] font-medium">
                              {t.savedToast}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="font-display text-2xl sm:text-3xl text-[#14192B] mb-6">
                      {t.guestsPrompt}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {t.guestRanges.map((range) => {
                        const selected = guests === range.id;
                        return (
                          <button
                            key={range.id}
                            type="button"
                            onClick={() => setGuests(range.id)}
                            className={`px-5 py-4 text-start border transition-all cursor-pointer rounded-sm flex items-center justify-between ${
                              selected
                                ? 'bg-[#14192B] border-[#14192B] text-[#E8CB78]'
                                : 'bg-[#FBF6EA] border-[#E7DCC3] text-[#14192B] hover:border-[#B8923A]'
                            }`}
                          >
                            <span className="text-sm font-medium tabular-nums">{range.label}</span>
                            {selected && <Check className="w-4 h-4 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="font-display text-2xl sm:text-3xl text-[#14192B] mb-6">
                      {t.themePrompt}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {SIGNATURE_THEMES.map((theme) => {
                        const selected = themeId === theme.id;
                        return (
                          <button
                            key={theme.id}
                            type="button"
                            onClick={() => setThemeId(theme.id)}
                            className={`group text-start border overflow-hidden rounded-sm transition-all cursor-pointer ${
                              selected
                                ? 'border-[#9C7A27] ring-1 ring-[#9C7A27] bg-[#14192B] text-[#FBF6EA]'
                                : 'border-[#E7DCC3] bg-[#FBF6EA] text-[#14192B] hover:border-[#B8923A]'
                            }`}
                          >
                            <SmartImage
                              src={theme.image}
                              alt={isRtl ? theme.nameAr : theme.nameEn}
                              objectPosition={theme.imagePosition}
                              style={{ filter: theme.imageFilter }}
                              aspectClassName="aspect-[16/9]"
                            />
                            <div className="p-4 flex items-center justify-between gap-2">
                              <div>
                                <p className="font-display text-xl leading-tight">
                                  {isRtl ? theme.nameAr : theme.nameEn}
                                </p>
                                <p
                                  className={`text-[11px] mt-0.5 ${
                                    selected ? 'text-[#E8CB78]' : 'text-[#6A6155]'
                                  }`}
                                >
                                  {isRtl ? theme.moodAr : theme.moodEn}
                                </p>
                              </div>
                              {selected && (
                                <span className="w-6 h-6 rounded-full bg-[#E8CB78] text-[#14192B] flex items-center justify-center shrink-0">
                                  <Check className="w-3.5 h-3.5" />
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="font-display text-2xl sm:text-3xl text-[#14192B] mb-6">
                      {t.detailsPrompt}
                    </h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <label className="block">
                          <span className="block text-xs font-medium text-[#14192B] mb-1.5">
                            {t.nameLabel} *
                          </span>
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              if (errorMsg) setErrorMsg('');
                            }}
                            placeholder={t.namePlaceholder}
                            className="w-full bg-[#FBF6EA] border border-[#D7C9AA] focus:border-[#9C7A27] rounded-sm px-4 py-3 text-sm text-[#14192B]"
                          />
                        </label>
                        <label className="block">
                          <span className="block text-xs font-medium text-[#14192B] mb-1.5">
                            {t.phoneLabel}
                          </span>
                          <input
                            type="tel"
                            dir="ltr"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder={t.phonePlaceholder}
                            className="w-full bg-[#FBF6EA] border border-[#D7C9AA] focus:border-[#9C7A27] rounded-sm px-4 py-3 text-sm text-[#14192B] tabular-nums"
                          />
                        </label>
                      </div>
                      <label className="block">
                        <span className="block text-xs font-medium text-[#14192B] mb-1.5">
                          {t.notesLabel}
                        </span>
                        <textarea
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder={t.notesPlaceholder}
                          className="w-full bg-[#FBF6EA] border border-[#D7C9AA] focus:border-[#9C7A27] rounded-sm px-4 py-3 text-sm text-[#14192B] resize-none"
                        />
                      </label>
                      {errorMsg && (
                        <p role="alert" className="text-xs font-medium text-[#B02A2A]">
                          {errorMsg}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Navigation controls */}
            <div className="mt-8 pt-6 border-t border-[#E7DCC3] flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className={`inline-flex items-center gap-2 text-xs sm:text-sm font-medium px-5 py-3 rounded-sm border transition-colors whitespace-nowrap ${
                  step === 0
                    ? 'border-[#E7DCC3] text-[#6A6155]/45 cursor-not-allowed'
                    : 'border-[#B8923A]/60 text-[#14192B] hover:bg-[#FBF6EA] cursor-pointer'
                }`}
              >
                <ArrowLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                <span>{t.back}</span>
              </button>

              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(4, s + 1))}
                  className="inline-flex items-center gap-2 bg-[#14192B] text-[#E8CB78] hover:bg-[#1E2540] text-xs sm:text-sm font-medium px-7 py-3 rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{t.next}</span>
                  <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                </button>
              ) : (
                <a
                  href={name.trim() ? buildWhatsAppUrl(buildSummaryMessage()) : '#planner'}
                  target={name.trim() ? '_blank' : undefined}
                  rel={name.trim() ? 'noopener noreferrer' : undefined}
                  onClick={(e) => {
                    if (!name.trim()) {
                      e.preventDefault();
                      setErrorMsg(t.validationError);
                      return;
                    }
                    setErrorMsg('');
                    trackWhatsAppClick('planner_submit');
                  }}
                  className="bg-gold-foil text-[#14192B] inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold px-7 py-3.5 rounded-sm shadow-[0_10px_28px_rgba(184,146,58,0.28)] hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.8} />
                  <span>{t.submit}</span>
                </a>
              )}
            </div>
          </div>

          {/* Live Celebration Brief Summary Column */}
          <aside className="lg:col-span-4 bg-[#14192B] text-[#FBF6EA] border border-[#E8CB78]/25 p-7 sm:p-8 lg:sticky lg:top-24">
            <p className="font-logo text-[11px] tracking-[0.24em] uppercase text-[#E8CB78] mb-2">
              {t.summaryTitle}
            </p>
            <div className="h-px w-12 bg-[#E8CB78]/50 mb-6" />

            <dl className="space-y-4 text-sm">
              <div className="flex justify-between gap-4 pb-3 border-b border-[#E8CB78]/15">
                <dt className="text-[#F3E9D2]/65">{t.steps[0]}</dt>
                <dd className="font-medium text-end text-[#FBF6EA]">{occasionLabel}</dd>
              </div>
              <div className="flex justify-between gap-4 pb-3 border-b border-[#E8CB78]/15">
                <dt className="text-[#F3E9D2]/65">{t.steps[1]}</dt>
                <dd className="font-medium text-end text-[#FBF6EA] tabular-nums">
                  {date || t.emptyValue}
                </dd>
              </div>
              <div className="flex justify-between gap-4 pb-3 border-b border-[#E8CB78]/15">
                <dt className="text-[#F3E9D2]/65">{t.steps[2]}</dt>
                <dd className="font-medium text-end text-[#FBF6EA] tabular-nums">{guestLabel}</dd>
              </div>
              <div className="flex justify-between gap-4 pb-3 border-b border-[#E8CB78]/15">
                <dt className="text-[#F3E9D2]/65">{t.steps[3]}</dt>
                <dd className="font-medium text-end text-[#E8CB78]">
                  {isRtl ? selectedTheme.nameAr : selectedTheme.nameEn}
                </dd>
              </div>
              {name.trim() && (
                <div className="flex justify-between gap-4 pb-3 border-b border-[#E8CB78]/15">
                  <dt className="text-[#F3E9D2]/65">{t.nameLabel}</dt>
                  <dd className="font-medium text-end text-[#FBF6EA]">{name.trim()}</dd>
                </div>
              )}
            </dl>

            <div className="mt-6 pt-4">
              <p className="text-xs text-[#F3E9D2]/65 leading-relaxed">
                {isRtl
                  ? 'لا توجد أسعار ثابتة أو دفع عبر الموقع. سيتم إرسال اختياراتك مباشرة عبر واتساب لتجهيز عرض سعر مخصص.'
                  : 'No online payment or fixed rates. Your brief opens directly in WhatsApp so our Al Ain team can craft a tailored quote.'}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
