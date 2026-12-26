import { useEffect, useRef, useState } from 'react';
import { Calendar, Download, MoveHorizontal } from 'lucide-react';
import { MEDIA_CONFIG } from '../config/siteConfig';
import { Language, TRANSLATIONS } from '../config/translations';
import { downloadSaveTheDateIcs } from '../utils/ics';
import { CornerOrnament, CrownDivider } from './LuxLogo';
import { EditorialReveal } from './LuxuryMotion';

interface InteractiveToolsProps {
  lang: Language;
  onJumpToPlannerWithDate: (date: string) => void;
}

export function InteractiveToolsSection({
  lang,
  onJumpToPlannerWithDate,
}: InteractiveToolsProps) {
  const tTrans = TRANSLATIONS[lang].transform;
  const tCount = TRANSLATIONS[lang].countdown;
  const isRtl = lang === 'ar';

  /* --- Before / After slider state --- */
  const [sliderPos, setSliderPos] = useState(52);
  const frameRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, ratio)));
  };

  /* --- Birthday Countdown state --- */
  const defaultFutureDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().split('T')[0];
  };

  const [targetDate, setTargetDate] = useState<string>(defaultFutureDate);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const targetMs = targetDate ? new Date(`${targetDate}T18:00:00`).getTime() : 0;
  const diffMs = targetMs - nowMs;
  const isToday =
    targetDate && targetDate === new Date().toISOString().split('T')[0];
  const isPast = targetDate && !isToday && diffMs <= 0;

  const daysLeft = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
  const hoursLeft = Math.max(0, Math.floor((diffMs / (1000 * 60 * 60)) % 24));
  const minutesLeft = Math.max(0, Math.floor((diffMs / (1000 * 60)) % 60));

  return (
    <section className="relative bg-[#FBF6EA] py-20 sm:py-28 lg:py-32 overflow-x-clip">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 space-y-24 lg:space-y-28">
        {/* Before / After Transformation Drag Slider */}
        <div>
          <EditorialReveal className="text-center max-w-2xl mx-auto mb-12">
            <p
              className={`text-xs text-[#9C7A27] mb-3 ${
                isRtl ? 'font-arabic text-base' : 'font-logo tracking-[0.28em] uppercase'
              }`}
            >
              {tTrans.eyebrow}
            </p>
            <h2
              className="font-display text-[#14192B] leading-[1.12]"
              style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.6rem)', textWrap: 'balance' }}
            >
              {tTrans.titleStart}{' '}
              <span className="italic text-gold-foil-dark">{tTrans.titleAccent}</span>
            </h2>
            <CrownDivider />
            <p className="text-sm text-[#6A6155]">{tTrans.dragLabel}</p>
          </EditorialReveal>

          <div
            ref={frameRef}
            onPointerDown={(e) => {
              draggingRef.current = true;
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current) return;
              updateFromClientX(e.clientX);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            className="relative w-full aspect-[16/9] max-h-[600px] overflow-hidden border border-[#E7DCC3] shadow-[0_24px_60px_rgba(20,25,43,0.12)] select-none touch-none cursor-ew-resize bg-[#14192B]"
            role="slider"
            tabIndex={0}
            aria-label="Before and after venue transformation slider"
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(sliderPos)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') setSliderPos((p) => Math.max(4, p - 4));
              if (e.key === 'ArrowRight') setSliderPos((p) => Math.min(96, p + 4));
            }}
          >
            {/* AFTER (full base layer) */}
            <img
              src={MEDIA_CONFIG.heroGala}
              alt={tTrans.afterLabel}
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <span className="absolute top-4 end-4 bg-[#14192B]/80 text-[#E8CB78] backdrop-blur-sm px-3.5 py-1.5 text-[11px] font-logo tracking-[0.2em] uppercase">
              {tTrans.afterLabel}
            </span>

            {/* BEFORE (clipped overlay) */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img
                src={MEDIA_CONFIG.emptyBallroom}
                alt={tTrans.beforeLabel}
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <span className="absolute top-4 start-4 bg-[#FBF6EA]/88 text-[#14192B] backdrop-blur-sm px-3.5 py-1.5 text-[11px] font-logo tracking-[0.2em] uppercase">
                {tTrans.beforeLabel}
              </span>
            </div>

            {/* Vertical gold divider + circular handle */}
            <div
              className="absolute top-0 bottom-0 w-[2px] bg-[#E8CB78] pointer-events-none shadow-[0_0_16px_rgba(232,203,120,0.8)]"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gold-foil text-[#14192B] border-2 border-[#FBF6EA] shadow-[0_8px_24px_rgba(20,25,43,0.32)] flex items-center justify-center">
                <MoveHorizontal className="w-5 h-5" strokeWidth={1.8} />
              </div>
            </div>
          </div>
        </div>

        {/* Birthday Countdown Card */}
        <EditorialReveal>
          <div className="relative bg-[#14192B] text-[#FBF6EA] border border-[#E8CB78]/30 p-8 sm:p-12 lg:p-14 overflow-hidden">
            <CornerOrnament position="tl" />
            <CornerOrnament position="tr" />
            <CornerOrnament position="bl" />
            <CornerOrnament position="br" />

            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <p
                  className={`text-xs text-[#E8CB78] mb-3 ${
                    isRtl ? 'font-arabic text-base' : 'font-logo tracking-[0.28em] uppercase'
                  }`}
                >
                  {tCount.eyebrow}
                </p>
                <h2
                  className="font-display text-[#FBF6EA] leading-[1.12] mb-4"
                  style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
                >
                  {tCount.titleStart}{' '}
                  <span className="italic text-gold-foil">{tCount.titleAccent}</span>
                </h2>
                <p className="font-body font-light text-sm sm:text-[15px] text-[#F3E9D2]/82 leading-relaxed mb-6 max-w-lg">
                  {tCount.description}
                </p>

                <label className="block max-w-xs mb-6">
                  <span className="block text-xs text-[#E8CB78] mb-2">
                    {tCount.dateLabel}
                  </span>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#E8CB78] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
                    <input
                      type="date"
                      value={targetDate}
                      onChange={(e) => setTargetDate(e.target.value)}
                      className="w-full bg-[#1C233A] border border-[#E8CB78]/40 focus:border-[#E8CB78] rounded-sm ps-10 pe-4 py-3 text-sm text-[#FBF6EA] tabular-nums"
                    />
                  </div>
                </label>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onJumpToPlannerWithDate(targetDate)}
                    className="bg-gold-foil text-[#14192B] font-medium text-sm px-6 py-3.5 rounded-sm hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
                  >
                    {tCount.planBtn}
                  </button>
                  {targetDate && (
                    <button
                      type="button"
                      onClick={() =>
                        downloadSaveTheDateIcs({
                          dateStr: targetDate,
                          title: 'My Celebration — Lux Fun Events',
                          description:
                            'Saved celebration date from Lux Fun Events, Al Ain. WhatsApp: +971 52 188 3506',
                        })
                      }
                      className="inline-flex items-center gap-2 border border-[#E8CB78]/50 text-[#FBF6EA] hover:border-[#E8CB78] hover:text-[#E8CB78] text-xs font-medium px-5 py-3.5 rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{tCount.saveDateBtn}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6 flex items-center justify-center">
                {isToday ? (
                  <p className="font-display italic text-3xl text-[#E8CB78] text-center max-w-sm">
                    {tCount.todayMessage}
                  </p>
                ) : isPast ? (
                  <p className="font-display italic text-2xl text-[#F3E9D2]/80 text-center max-w-sm">
                    {tCount.pastMessage}
                  </p>
                ) : (
                  <div className="grid grid-cols-3 gap-4 sm:gap-7 w-full max-w-md text-center">
                    {[
                      { value: daysLeft, label: tCount.daysLabel },
                      { value: hoursLeft, label: tCount.hoursLabel },
                      { value: minutesLeft, label: tCount.minutesLabel },
                    ].map((unit) => (
                      <div
                        key={unit.label}
                        className="border border-[#E8CB78]/30 bg-[#1B2238]/75 py-6 px-3 sm:px-5"
                      >
                        <div className="font-display text-4xl sm:text-6xl text-gold-foil leading-none tabular-nums">
                          {String(unit.value).padStart(2, '0')}
                        </div>
                        <div className="mt-2.5 text-[11px] uppercase tracking-[0.2em] text-[#F3E9D2]/70 font-logo">
                          {unit.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
