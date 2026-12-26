import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../config/siteConfig';
import { Language, TRANSLATIONS } from '../config/translations';

interface WhatsAppWidgetProps {
  lang: Language;
}

/**
 * Persistent floating WhatsApp booking button fixed bottom-right (bottom-left in RTL Arabic).
 * Official #25D366 green circle, white icon, red "1" badge, soft pulsing ring,
 * gentle bounce every 6 seconds, and dismissible welcome bubble appearing after 3 seconds.
 */
export function WhatsAppWidget({ lang }: WhatsAppWidgetProps) {
  const copy = TRANSLATIONS[lang].whatsappWidget;
  const isRtl = lang === 'ar';
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!dismissed) setBubbleVisible(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [dismissed]);

  const handleDismiss = () => {
    setDismissed(true);
    setBubbleVisible(false);
  };

  const href = buildWhatsAppUrl(copy.defaultMessage);

  return (
    <div
      className={`fixed z-50 flex flex-col gap-3 ${
        isRtl
          ? 'left-4 sm:left-6 items-start'
          : 'right-4 sm:right-6 items-end'
      }`}
      style={{
        bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))',
      }}
    >
      <AnimatePresence>
        {bubbleVisible && !dismissed && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-[260px] bg-[#FBF6EA] text-[#14192B] border border-[#E7DCC3] shadow-[0_14px_38px_rgba(20,25,43,0.16)] rounded-2xl px-4 py-3 pe-8 text-sm leading-snug"
          >
            <button
              type="button"
              onClick={handleDismiss}
              aria-label={copy.dismiss}
              className="absolute top-2 end-2 p-1 rounded-full text-[#6A6155] hover:text-[#14192B] hover:bg-[#F3E9D2] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('floating_bubble')}
              className="block font-medium hover:text-[#9C7A27] transition-colors"
            >
              {copy.bubble}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative animate-wa-bounce">
        {/* Soft pulsing ring */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] animate-wa-ring pointer-events-none"
        />

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.ariaLabel}
          onClick={() => trackWhatsAppClick('floating_button')}
          className="relative flex items-center justify-center w-[58px] h-[58px] sm:w-[62px] sm:h-[62px] rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.42)] hover:scale-105 transition-transform duration-200 focus-visible:outline-[#14192B]"
        >
          {/* Official WhatsApp glyph */}
          <svg
            viewBox="0 0 32 32"
            fill="currentColor"
            className="w-7 h-7 sm:w-8 sm:h-8"
            aria-hidden="true"
          >
            <path d="M16.002 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.58-1.73a12.74 12.74 0 0 0 6.32 1.67h.01c7.06 0 12.79-5.73 12.79-12.8 0-3.42-1.33-6.63-3.75-9.05A12.7 12.7 0 0 0 16.002 3.2zm0 23.38h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.39a10.58 10.58 0 0 1-1.62-5.64c0-5.87 4.78-10.65 10.65-10.65 2.84 0 5.51 1.11 7.52 3.12a10.58 10.58 0 0 1 3.12 7.53c0 5.87-4.78 10.62-10.75 10.62zm5.84-7.97c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.51-.16-.72.16-.21.32-.83 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.99-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.44 4.81.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
          </svg>

          {/* Red notification badge showing "1" */}
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -end-0.5 flex items-center justify-center min-w-[20px] h-[20px] px-1 rounded-full bg-[#E53935] text-white text-[11px] font-semibold leading-none border-2 border-[#FBF6EA] tabular-nums"
          >
            1
          </span>
        </a>
      </div>
    </div>
  );
}
