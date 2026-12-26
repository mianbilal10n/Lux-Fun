/**
 * Lux Fun Events — Single Editable Business & Media Configuration
 * Update any field below to customize business details, hours, photos, and copy.
 */

export const WHATSAPP_NUMBER = '971521883506';

export interface OpeningHourEntry {
  dayEn: string;
  dayAr: string;
  hours: string; // Leave empty "" or "[ADD HOURS]" to hide that day automatically
}

export const SITE_CONFIG = {
  brandName: 'Lux Fun Events',
  logoUrl: '/assets/aistudio/IMG_20261226_065840_42da241d.jpg',
  taglineEn: 'Celebrate in Style',
  taglineAr: 'احتفل بأناقة',
  cityEn: 'Al Ain, Abu Dhabi Emirate, United Arab Emirates',
  cityAr: 'العين، إمارة أبوظبي، الإمارات العربية المتحدة',
  shortCityEn: 'Al Ain, UAE',
  shortCityAr: 'العين، الإمارات',
  // Set to your real street address. If left empty or "[ADD ADDRESS]", the address block & copy button stay hidden.
  address: '[ADD ADDRESS]',
  whatsappNumber: WHATSAPP_NUMBER,
  displayPhone: '+971 52 188 3506',
  instagramHandle: '@luxfunevents',
  instagramUrl: 'https://www.instagram.com/luxfunevents/',
  mapEmbedUrl: 'https://maps.google.com/maps?q=Lux+Fun+Events,+Al+Ain,+UAE&t=&z=13&ie=UTF8&iwloc=&output=embed',
  mapDirectionsUrl: 'https://www.google.com/maps/search/?api=1&query=Lux+Fun+Events,+Al+Ain,+UAE',
  // Hide any day left empty "" or containing "[ADD HOURS]"
  openingHours: [
    { dayEn: 'Saturday', dayAr: 'السبت', hours: '9:00 AM – 6:00 PM' },
    { dayEn: 'Sunday', dayAr: 'الأحد', hours: '[ADD HOURS]' },
    { dayEn: 'Monday', dayAr: 'الاثنين', hours: '[ADD HOURS]' },
    { dayEn: 'Tuesday', dayAr: 'الثلاثاء', hours: '[ADD HOURS]' },
    { dayEn: 'Wednesday', dayAr: 'الأربعاء', hours: '[ADD HOURS]' },
    { dayEn: 'Thursday', dayAr: 'الخميس', hours: '[ADD HOURS]' },
    { dayEn: 'Friday', dayAr: 'الجمعة', hours: '[ADD HOURS]' },
  ] as OpeningHourEntry[],
} as const;

export function isConfiguredValue(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('[ADD ') && trimmed.endsWith(']')) return false;
  return true;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildCallUrl(): string {
  return `tel:+${WHATSAPP_NUMBER}`;
}

/**
 * Analytics-ready hook: dispatches a custom browser event on every WhatsApp click
 * so GA4, Meta Pixel, or Tag Manager can listen without editing components.
 */
export function trackWhatsAppClick(context: string): void {
  if (typeof window === 'undefined') return;
  const payload = { context, number: WHATSAPP_NUMBER, timestamp: Date.now() };
  window.dispatchEvent(new CustomEvent('luxfun:whatsapp_click', { detail: payload }));
  const win = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({ event: 'whatsapp_booking_click', booking_context: context });
  }
}

/**
 * Single centralized media array/map so the owner can easily swap in real event photos
 * (local assets or hosted HTTPS URLs).
 */
export const MEDIA_CONFIG = {
  heroGala: '/src/assets/images/hero_royal_gala_1798250864811.jpg',
  kidsParty: '/src/assets/images/kids_pastel_party_1798250865580.jpg',
  babyShower: '/src/assets/images/baby_shower_ivory_1798250866015.jpg',
  anniversary: '/src/assets/images/anniversary_table_1798250866729.jpg',
  corporateStage: '/src/assets/images/corporate_event_stage_1798250866436.jpg',
  emptyBallroom: '/src/assets/images/empty_ballroom_before_1798250867641.jpg',
} as const;

export const HERO_SLIDES = [
  {
    src: MEDIA_CONFIG.heroGala,
    altEn: 'Grand golden birthday gala hall styled with champagne drapery and metallic balloon arches',
    altAr: 'قاعة احتفال عيد ميلاد ملكية مزينة بالستائر الذهبية وأقواس البالونات الفاخرة',
    filterClass: 'brightness-[0.86] saturate-[1.03]',
  },
  {
    src: MEDIA_CONFIG.anniversary,
    altEn: 'Candlelit anniversary dining table with midnight navy velvet and brushed gold tableware',
    altAr: 'مائدة عشاء ذكرى زواج فاخرة بمخمل كحلي وأدوات مائدة ذهبية مضاءة بالشموع',
    filterClass: 'brightness-[0.80] saturate-[1.06]',
  },
  {
    src: MEDIA_CONFIG.corporateStage,
    altEn: 'Luxury corporate conference stage featuring fluted midnight navy panels and illuminated gold arches',
    altAr: 'منصة مؤتمر وحفل شركات فاخر باللون الكحلي الملكي والأقواس الذهبية المضيئة',
    filterClass: 'brightness-[0.84] saturate-[1.02]',
  },
] as const;

export type ServiceId = 'birthday' | 'kids' | 'baby_shower' | 'anniversary' | 'corporate';

export interface ServiceItem {
  id: ServiceId;
  number: string;
  image: string;
  imagePosition: string;
  titleEn: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  detailEn: string;
  detailAr: string;
  waMessageEn: string;
  waMessageAr: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'birthday',
    number: '01',
    image: MEDIA_CONFIG.heroGala,
    imagePosition: 'center center',
    titleEn: 'Birthday Party Planning',
    titleAr: 'تنسيق حفلات أعياد الميلاد',
    summaryEn: 'Milestone evenings and private villa soirées sculpted with golden arches, florals, and candlelight.',
    summaryAr: 'أمسيات مميزة وحفلات خاصة مزينة بالأقواس الذهبية والورود وإضاءة الشموع الدافئة.',
    detailEn: 'Backdrop architecture · Balloon artistry · Table styling',
    detailAr: 'تصميم الخلفيات · تنسيق البالونات · تجهيز الموائد',
    waMessageEn: 'Hello Lux Fun Events! I would like to inquire about Birthday Party Planning in Al Ain.',
    waMessageAr: 'مرحباً لوكس فن إيفنتس! أود الاستفسار عن تنسيق حفل عيد ميلاد في العين.',
  },
  {
    id: 'kids',
    number: '02',
    image: MEDIA_CONFIG.kidsParty,
    imagePosition: 'center 42%',
    titleEn: "Children's Party Planning",
    titleAr: 'تنسيق حفلات الأطفال',
    summaryEn: 'Joyful, storybook worlds designed with pastel palettes, bespoke plinths, and refined playful charm.',
    summaryAr: 'عوالم مبهجة بألوان الباستيل وقواعد الكيك المصممة خصيصاً بأناقة مرحة تبهج الصغار.',
    detailEn: 'Themed worlds · Dessert plinths · Kid-sized seating',
    detailAr: 'ثيمات مبتكرة · منصات حلويات · جلسات مخصصة للأطفال',
    waMessageEn: "Hello Lux Fun Events! I would like to plan a Children's Party in Al Ain.",
    waMessageAr: 'مرحباً لوكس فن إيفنتس! أود التخطيط لحفل أطفال في العين.',
  },
  {
    id: 'baby_shower',
    number: '03',
    image: MEDIA_CONFIG.babyShower,
    imagePosition: 'center 35%',
    titleEn: 'Baby Shower Planning',
    titleAr: 'تنسيق حفلات استقبال المولود',
    summaryEn: 'Sunlit ivory ateliers with soft blush balloons, botanical clouds, and tender keepsake styling.',
    summaryAr: 'أجواء عاجية مشرقة مع بالونات هادئة وتنسيقات زهور ناعمة ترحب بأجمل البدايات.',
    detailEn: 'Gender reveals · Soft florals · Welcome styling',
    detailAr: 'كشف جنس المولود · زهور ناعمة · تنسيق الضيافة',
    waMessageEn: 'Hello Lux Fun Events! I would like to plan a Baby Shower celebration in Al Ain.',
    waMessageAr: 'مرحباً لوكس فن إيفنتس! أود تنسيق حفل استقبال مولود في العين.',
  },
  {
    id: 'anniversary',
    number: '04',
    image: MEDIA_CONFIG.anniversary,
    imagePosition: 'center center',
    titleEn: 'Anniversary Party Planning',
    titleAr: 'تنسيق حفلات ذكرى الزواج',
    summaryEn: 'Intimate candlelit dining framed in ivory linen, midnight velvet, and timeless gold flatware.',
    summaryAr: 'أمسيات رومانسية على ضوء الشموع باللون العاجي والمخمل الكحلي واللمسات الذهبية.',
    detailEn: 'Romantic tablescapes · Taper candles · Fresh roses',
    detailAr: 'تنسيق طاولات رومانسية · شموع طويلة · ورود طبيعية',
    waMessageEn: 'Hello Lux Fun Events! I would like to arrange an Anniversary celebration in Al Ain.',
    waMessageAr: 'مرحباً لوكس فن إيفنتس! أود ترتيب احتفال ذكرى زواج في العين.',
  },
  {
    id: 'corporate',
    number: '05',
    image: MEDIA_CONFIG.corporateStage,
    imagePosition: 'center center',
    titleEn: 'Corporate & Conference Events',
    titleAr: 'فعاليات الشركات والمؤتمرات',
    summaryEn: 'Executive stages, brand gala dinners, and polished conference styling with commanding architectural presence.',
    summaryAr: 'منصات تنفيذية وعشاء رسمي وتنسيق مؤتمرات راقٍ يعكس هيبة علامتك التجارية.',
    detailEn: 'Stage design · Gala dining · End-to-end styling',
    detailAr: 'تصميم المنصات · عشاء رسمي · إشراف وتنسيق متكامل',
    waMessageEn: 'Hello Lux Fun Events! I would like to discuss a Corporate or Conference event in Al Ain.',
    waMessageAr: 'مرحباً لوكس فن إيفنتس! أود مناقشة فعالية شركات أو مؤتمر في العين.',
  },
];

export type ThemeId = 'golden-glam' | 'pastel-dreams' | 'balloon-wonderland' | 'elegant-minimal';

export interface ThemeItem {
  id: ThemeId;
  image: string;
  imageFilter: string;
  imagePosition: string;
  nameEn: string;
  nameAr: string;
  moodEn: string;
  moodAr: string;
  descriptionEn: string;
  descriptionAr: string;
  palette: string[];
  paletteLabelsEn: string[];
  paletteLabelsAr: string[];
  highlightsEn: string[];
  highlightsAr: string[];
}

export const SIGNATURE_THEMES: ThemeItem[] = [
  {
    id: 'golden-glam',
    image: MEDIA_CONFIG.heroGala,
    imageFilter: 'contrast(1.04) saturate(1.06)',
    imagePosition: 'center center',
    nameEn: 'Golden Glam',
    nameAr: 'بريق الذهب الملكي',
    moodEn: 'Grand · Candlelit · Regal',
    moodAr: 'فخم · مضاء بالشموع · ملكي',
    descriptionEn:
      'Brushed gold arches, layered pearl and chrome balloons, ivory silk draping, and warm chandelier glow crafted for unforgettable milestone nights.',
    descriptionAr:
      'أقواس ذهبية مصقولة وطبقات بالونات اللؤلؤ والذهب مع ستائر حريرية عاجية وتوهج الثريات لليالٍ لا تُنسى.',
    palette: ['#9C7A27', '#E8CB78', '#FBF6EA', '#14192B'],
    paletteLabelsEn: ['Antique Gold', 'Champagne Foil', 'Warm Ivory', 'Midnight Navy'],
    paletteLabelsAr: ['ذهب عتيق', 'ذهب فاتح', 'عاجي دافئ', 'كحلي ليلي'],
    highlightsEn: ['Custom multi-arch backdrop', 'Organic metallic balloon installation', 'Gold-rimmed candlelit tablescapes'],
    highlightsAr: ['خلفية أقواس متعددة الطبقات', 'تنسيق بالونات معدنية فاخر', 'موائد مضاءة بالشموع بإطارات ذهبية'],
  },
  {
    id: 'pastel-dreams',
    image: MEDIA_CONFIG.kidsParty,
    imageFilter: 'brightness(1.03) saturate(1.05)',
    imagePosition: 'center 38%',
    nameEn: 'Pastel Dreams',
    nameAr: 'أحلام الباستيل',
    moodEn: 'Whimsical · Sunlit · Joyful',
    moodAr: 'حالم · مشرق · مبهج',
    descriptionEn:
      'Soft blush, buttercream ivory, and satin gold balloons curving over sculptural white arches with miniature banquet seating made for joyful little guests.',
    descriptionAr:
      'بالونات وردية ناعمة وعاجية مع لمسات الذهب الساتان تنساب فوق أقواس بيضاء وجلسات مخصصة لإسعاد الصغار.',
    palette: ['#F4DCD6', '#F3E9D2', '#C9A246', '#FBF6EA'],
    paletteLabelsEn: ['Soft Blush', 'Champagne Cream', 'Satin Gold', 'Alabaster'],
    paletteLabelsAr: ['وردي ناعم', 'شامبانيا كريمي', 'ذهب حريري', 'أبيض عاجي'],
    highlightsEn: ['Sculpted pedestal cake display', 'Airy floral & balloon garlands', 'Tailored lounge & mini banquet seating'],
    highlightsAr: ['منصات كيك منحوتة أنيقة', 'أقواس زهور وبالونات ناعمة', 'جلسات وطاولات أطفال متناسقة'],
  },
  {
    id: 'balloon-wonderland',
    image: MEDIA_CONFIG.babyShower,
    imageFilter: 'contrast(1.02) brightness(1.02) saturate(0.95)',
    imagePosition: '60% 35%',
    nameEn: 'Balloon Wonderland',
    nameAr: 'عالم البالونات الساحر',
    moodEn: 'Airy · Sculptural · Celebratory',
    moodAr: 'منسق · فني · احتفالي',
    descriptionEn:
      'Cloud-like clusters of matte ivory, pearl champagne, and blush balloons woven with delicate garden roses and feathery botanical textures.',
    descriptionAr:
      'تشكيلات سحابية من بالونات العاج واللؤلؤ والوردي الفاتح ممزوجة بزهور الحديقة الطبيعية وتفاصيل رقيقة.',
    palette: ['#FBF6EA', '#E7DCC3', '#D9B98C', '#F4DCD6'],
    paletteLabelsEn: ['Pearl Ivory', 'Warm Sand', 'Honey Gold', 'Petal Blush'],
    paletteLabelsAr: ['لؤلؤ عاجي', 'رملي دافئ', 'ذهب عسلي', 'وردي بتلات'],
    highlightsEn: ['Layered organic balloon clouds', 'Botanical floral weaving', 'Photo-ready arched entry framing'],
    highlightsAr: ['سحب بالونات عضوية متدرجة', 'دمج الزهور الطبيعية مع البالونات', 'مدخل مقوّس مثالي للتصوير'],
  },
  {
    id: 'elegant-minimal',
    image: MEDIA_CONFIG.anniversary,
    imageFilter: 'contrast(1.06) brightness(0.96) saturate(0.98)',
    imagePosition: 'center center',
    nameEn: 'Elegant Minimal',
    nameAr: 'الفخامة الهادئة',
    moodEn: 'Quiet · Tailored · Timeless',
    moodAr: 'هادئ · متقن · خالد',
    descriptionEn:
      'Architectural restraint shaped by deep midnight velvet, crisp pressed linen, slender brass taper holders, and monochromatic white florals.',
    descriptionAr:
      'بساطة معمارية راقية يجمعها المخمل الكحلي والكتان الأبيض النقي وشمعدانات النحاس والزهور البيضاء.',
    palette: ['#14192B', '#FBF6EA', '#9C7A27', '#6A6155'],
    paletteLabelsEn: ['Midnight Navy', 'Crisp Linen', 'Brushed Brass', 'Warm Taupe'],
    paletteLabelsAr: ['كحلي عميق', 'كتان ناصع', 'نحاس مصقول', 'رمادي دافئ'],
    highlightsEn: ['Tailored velvet & linen draping', 'Minimalist floral runners', 'Warm architectural uplighting'],
    highlightsAr: ['مخمل وكتان مفصّل بعناية', 'تنسيقات زهور خطية ناعمة', 'إضاءة معمارية دافئة'],
  },
];

export type GalleryCategory = 'all' | 'birthday' | 'kids' | 'baby_shower' | 'anniversary' | 'corporate';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  image: string;
  imagePosition: string;
  imageFilter?: string;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  altEn: string;
  altAr: string;
  aspect: 'tall' | 'wide' | 'square';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'birthday',
    image: MEDIA_CONFIG.heroGala,
    imagePosition: 'center center',
    titleEn: 'Royal Gold Arch Gala',
    titleAr: 'أمسية القوس الذهبي الملكي',
    subtitleEn: 'Birthday Styling · Al Ain',
    subtitleAr: 'تنسيق عيد ميلاد · العين',
    altEn: 'Gold balloon arch and candlelit banquet tables for a milestone birthday gala',
    altAr: 'قوس بالونات ذهبي وموائد مضاءة بالشموع لحفل عيد ميلاد فاخر',
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    category: 'kids',
    image: MEDIA_CONFIG.kidsParty,
    imagePosition: '35% 40%',
    titleEn: 'Blush & Ivory Salon',
    titleAr: 'صالون الوردي والعاجي',
    subtitleEn: "Children's Party · Pastel Dreams",
    subtitleAr: 'حفل أطفال · أحلام الباستيل',
    altEn: "Children's birthday celebration with blush balloon garland and white arch plinths",
    altAr: 'حفل عيد ميلاد للأطفال بأقواس البالونات الوردية وقواعد الكيك البيضاء',
    aspect: 'tall',
  },
  {
    id: 'gal-3',
    category: 'baby_shower',
    image: MEDIA_CONFIG.babyShower,
    imagePosition: 'center 35%',
    titleEn: 'Morning Garden Welcome',
    titleAr: 'صباح الترحيب بالمولود',
    subtitleEn: 'Baby Shower · Balloon Wonderland',
    subtitleAr: 'استقبال مولود · عالم البالونات',
    altEn: 'Ivory and champagne baby shower setup with floral arch in sunlit room',
    altAr: 'تنسيق استقبال مولود بألوان العاج والشامبانيا تحت ضوء الشمس الطبيعي',
    aspect: 'square',
  },
  {
    id: 'gal-4',
    category: 'anniversary',
    image: MEDIA_CONFIG.anniversary,
    imagePosition: 'center center',
    titleEn: 'Midnight Velvet Soirée',
    titleAr: 'أمسية المخمل الكحلي',
    subtitleEn: 'Anniversary · Candlelit Table',
    subtitleAr: 'ذكرى زواج · مائدة بالشموع',
    altEn: 'Intimate anniversary dinner table with navy velvet runner and brass candles',
    altAr: 'طاولة عشاء ذكرى زواج بمفرش مخمل كحلي وشموع ذهبية دافئة',
    aspect: 'wide',
  },
  {
    id: 'gal-5',
    category: 'corporate',
    image: MEDIA_CONFIG.corporateStage,
    imagePosition: 'center center',
    titleEn: 'Fluted Navy Summit Stage',
    titleAr: 'منصة القمة الكحلية والذهبية',
    subtitleEn: 'Corporate & Conference · Gala Hall',
    subtitleAr: 'شركات ومؤتمرات · قاعة الاحتفال',
    altEn: 'Corporate gala stage featuring midnight navy fluted panels and glowing gold arches',
    altAr: 'منصة مؤتمر وعشاء شركات بألواح كحلية وأقواس ذهبية مضيئة',
    aspect: 'wide',
  },
  {
    id: 'gal-6',
    category: 'birthday',
    image: MEDIA_CONFIG.heroGala,
    imagePosition: '78% 60%',
    imageFilter: 'contrast(1.06) brightness(0.95)',
    titleEn: 'Golden Columns & Candlelight',
    titleAr: 'الأعمدة الذهبية والشموع',
    subtitleEn: 'Birthday Detail · Metallic Styling',
    subtitleAr: 'تفاصيل عيد ميلاد · لمسات ذهبية',
    altEn: 'Close editorial framing of metallic gold balloons and draped ivory banquet table',
    altAr: 'لقطة مقربة لبالونات الذهب المعدني ومائدة الحفل العاجية',
    aspect: 'tall',
  },
  {
    id: 'gal-7',
    category: 'kids',
    image: MEDIA_CONFIG.kidsParty,
    imagePosition: '82% 65%',
    titleEn: 'Miniature Banquet Setting',
    titleAr: 'مائدة الأميرات والأمراء',
    subtitleEn: "Children's Party · Table Design",
    subtitleAr: 'حفل أطفال · تصميم الطاولات',
    altEn: 'Petite children banquet table with gold chiavari chairs and linen drapery',
    altAr: 'طاولة أطفال أنيقة بكراسي ذهبية ومفارش كتان ناعمة',
    aspect: 'square',
  },
  {
    id: 'gal-8',
    category: 'corporate',
    image: MEDIA_CONFIG.corporateStage,
    imagePosition: '18% 68%',
    imageFilter: 'contrast(1.04) brightness(0.94)',
    titleEn: 'Executive Dining Tables',
    titleAr: 'موائد الضيافة التنفيذية',
    subtitleEn: 'Corporate Gala · Table Styling',
    subtitleAr: 'حفل شركات · تنسيق الموائد',
    altEn: 'Formal ivory and gold round gala tables arranged before a corporate stage',
    altAr: 'موائد رسمية دائرية بالعاجي والذهبي أمام منصة المؤتمر',
    aspect: 'square',
  },
];

export interface PackageTier {
  id: 'silver' | 'golden' | 'royal';
  featured: boolean;
  nameEn: string;
  nameAr: string;
  subtitleEn: string;
  subtitleAr: string;
  featuresEn: string[];
  featuresAr: string[];
  waMessageEn: string;
  waMessageAr: string;
}

export const PACKAGES: PackageTier[] = [
  {
    id: 'silver',
    featured: false,
    nameEn: 'Silver Sparkle',
    nameAr: 'بريق الفضة',
    subtitleEn: 'Refined styling for intimate home and villa gatherings',
    subtitleAr: 'تنسيق أنيق للمناسبات الحميمة في المنزل أو الفيلا',
    featuresEn: [
      '[Editable] Custom color palette consultation',
      '[Editable] Focal backdrop with organic balloon styling',
      '[Editable] Coordinated cake plinth or dessert table accent',
      '[Editable] Setup & collection across Al Ain',
    ],
    featuresAr: [
      '[قابل للتعديل] استشارة اختيار الألوان والتصميم',
      '[قابل للتعديل] خلفية رئيسية مع تنسيق بالونات أنيق',
      '[قابل للتعديل] منصة كيك أو طاولة حلويات متناسقة',
      '[قابل للتعديل] التركيب والإزالة داخل العين',
    ],
    waMessageEn: 'Hello Lux Fun Events! Please share a custom quote for the Silver Sparkle package.',
    waMessageAr: 'مرحباً لوكس فن إيفنتس! أرجو مشاركة عرض سعر مخصص لباقة بريق الفضة.',
  },
  {
    id: 'golden',
    featured: true,
    nameEn: 'Golden Glam',
    nameAr: 'بريق الذهب',
    subtitleEn: 'Our signature celebration styling with rich layered presence',
    subtitleAr: 'توقيعنا الاحتفالي المميز بحضور بصري غني ومتكامل',
    featuresEn: [
      '[Editable] Everything in Silver Sparkle',
      '[Editable] Multi-arch statement backdrop & welcome framing',
      '[Editable] Fresh floral touches & candlelit table styling',
      '[Editable] Custom linen draping & curated props',
      '[Editable] Dedicated on-site styling supervision',
    ],
    featuresAr: [
      '[قابل للتعديل] كل ما تشمله باقة بريق الفضة',
      '[قابل للتعديل] خلفية أقواس متعددة ومدخل ترحيبي فخم',
      '[قابل للتعديل] لمسات زهور طبيعية وتنسيق طاولات بالشموع',
      '[قابل للتعديل] أقمشة فاخرة وديكورات منتقاة بعناية',
      '[قابل للتعديل] إشراف مباشر على التنسيق في موقع الحفل',
    ],
    waMessageEn: 'Hello Lux Fun Events! I am interested in the signature Golden Glam package. Could you share a quote?',
    waMessageAr: 'مرحباً لوكس فن إيفنتس! أهتم بباقة بريق الذهب المميزة. هل يمكنكم مشاركة عرض سعر؟',
  },
  {
    id: 'royal',
    featured: false,
    nameEn: 'Royal Crown',
    nameAr: 'التاج الملكي',
    subtitleEn: 'Full-scale bespoke production for grand ballrooms and galas',
    subtitleAr: 'إنتاج وتصميم متكامل للقاعات الكبرى والفعاليات الرسمية',
    featuresEn: [
      '[Editable] Everything in Golden Glam',
      '[Editable] Full venue spatial design & architectural lighting',
      '[Editable] Stage design, entrance tunnel & lounge styling',
      '[Editable] Coordination of floral, dessert & entertainment partners',
      '[Editable] End-to-end event day management',
    ],
    featuresAr: [
      '[قابل للتعديل] كل ما تشمله باقة بريق الذهب',
      '[قابل للتعديل] تصميم معماري كامل للقاعة وإضاءة احترافية',
      '[قابل للتعديل] تصميم المنصة ومدخل الحفل وجلسات الضيوف',
      '[قابل للتعديل] تنسيق شركاء الزهور والحلويات والترفيه',
      '[قابل للتعديل] إدارة وتنظيم متكامل ليوم الفعالية',
    ],
    waMessageEn: 'Hello Lux Fun Events! I would like a bespoke quote for the Royal Crown full-production package.',
    waMessageAr: 'مرحباً لوكس فن إيفنتس! أود الحصول على عرض سعر مخصص لباقة التاج الملكي المتكاملة.',
  },
];

export interface TestimonialItem {
  id: string;
  quoteEn: string;
  quoteAr: string;
  authorEn: string;
  authorAr: string;
  occasionEn: string;
  occasionAr: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quoteEn: '[Add real client review describing how Lux Fun Events transformed their celebration in Al Ain.]',
    quoteAr: '[أضف تقييماً حقيقياً لأحد العملاء يصف كيف حوّلت لوكس فن إيفنتس مناسبته إلى ذكرى لا تُنسى في العين.]',
    authorEn: '[Client Name]',
    authorAr: '[اسم العميل]',
    occasionEn: '[Occasion · Al Ain]',
    occasionAr: '[المناسبة · العين]',
  },
  {
    id: 't2',
    quoteEn: '[Add real parent review about a children’s birthday or baby shower styling experience.]',
    quoteAr: '[أضف رأياً حقيقياً لولي أمر عن تجربة تنسيق حفل أطفال أو استقبال مولود.]',
    authorEn: '[Client Name]',
    authorAr: '[اسم العميل]',
    occasionEn: '[Occasion · Al Ain]',
    occasionAr: '[المناسبة · العين]',
  },
  {
    id: 't3',
    quoteEn: '[Add real corporate or anniversary client feedback highlighting attention to detail and punctual setup.]',
    quoteAr: '[أضف تقييم عميل شركات أو ذكرى زواج يبرز دقة التفاصيل والالتزام بالمواعيد.]',
    authorEn: '[Client Name]',
    authorAr: '[اسم العميل]',
    occasionEn: '[Occasion · Al Ain]',
    occasionAr: '[المناسبة · العين]',
  },
];

export interface FaqItem {
  id: string;
  questionEn: string;
  questionAr: string;
  answerEn: string;
  answerAr: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'advance',
    questionEn: 'How far in advance should we book our celebration?',
    questionAr: 'كم المدة المفضلة للحجز المسبق لمناسبتنا؟',
    answerEn:
      '[Editable] We encourage reaching out as soon as your date is chosen—especially for weekend dates and seasonal gatherings in Al Ain. Message us on WhatsApp with your event date so we can confirm availability right away.',
    answerAr:
      '[قابل للتعديل] ننصح بالتواصل فور تحديد موعد المناسبة، خصوصاً في عطلات نهاية الأسبوع والمواسم المزدحمة في العين. أرسل لنا التاريخ عبر واتساب لتأكيد التوفر مباشرة.',
  },
  {
    id: 'venues',
    questionEn: 'Do you style private homes as well as hotel venues?',
    questionAr: 'هل تقومون بالتنسيق في المنازل الخاصة والفنادق على حد سواء؟',
    answerEn:
      '[Editable] Yes. Our styling adapts seamlessly to living rooms, villa majlises, outdoor gardens, private halls, hotel ballrooms, and corporate conference venues across Al Ain.',
    answerAr:
      '[قابل للتعديل] نعم. نصمّم وننسّق المساحات المنزلية والمجالس وحدائق الفلل والقاعات الخاصة وقاعات الفنادق ومراكز المؤتمرات في العين.',
  },
  {
    id: 'themes',
    questionEn: 'Can we request a completely custom theme and palette?',
    questionAr: 'هل يمكننا طلب ثيم وألوان مخصصة بالكامل؟',
    answerEn:
      '[Editable] Absolutely. Every setup can be tailored around your preferred palette, floral direction, balloon artistry, and backdrop concept. Share your inspiration photos on WhatsApp and we will craft a cohesive mood direction.',
    answerAr:
      '[قابل للتعديل] بكل تأكيد. نصمم كل مناسبة بما يناسب ألوانكم المفضلة وتوجهكم في الزهور والبالونات والخلفية. شاركونا صور الإلهام عبر واتساب لنعد تصوراً متناسقاً.',
  },
  {
    id: 'kids-ent',
    questionEn: "Do you arrange entertainment for children's parties?",
    questionAr: 'هل توفرون تنسيق الأنشطة الترفيهية لحفلات الأطفال؟',
    answerEn:
      "[Editable] Yes, alongside decor and dessert styling, we can discuss optional coordination for age-appropriate children's activities and entertainment partners. Let us know the guest age range when messaging us.",
    answerAr:
      '[قابل للتعديل] نعم، إلى جانب الديكور وطاولات الحلويات، يمكننا مناقشة تنسيق أنشطة وفقرات ترفيهية مناسبة لأعمار الأطفال بالتعاون مع شركاء متخصصين.',
  },
  {
    id: 'payments',
    questionEn: 'How do quotes and payment plans work?',
    questionAr: 'كيف يتم احتساب عرض السعر وخطة الدفع؟',
    answerEn:
      '[Editable] Every quote is prepared individually after reviewing your occasion, date, guest count, venue, and decor scope—never one-size-fits-all. Message us on WhatsApp for a clear breakdown and deposit schedule.',
    answerAr:
      '[قابل للتعديل] يُعدّ كل عرض سعر بشكل خاص حسب المناسبة والتاريخ وعدد الضيوف والمكان ونطاق التنسيق. تواصلوا معنا عبر واتساب للحصول على التفاصيل الكاملة وجدول الدفعات.',
  },
];

export const INSTAGRAM_TILES = [
  { id: 'ig1', image: MEDIA_CONFIG.heroGala, position: 'center center', captionEn: 'Golden arch styling', captionAr: 'تنسيق القوس الذهبي' },
  { id: 'ig2', image: MEDIA_CONFIG.kidsParty, position: '40% 42%', captionEn: 'Pastel salon celebration', captionAr: 'حفل ألوان الباستيل' },
  { id: 'ig3', image: MEDIA_CONFIG.babyShower, position: 'center 35%', captionEn: 'Ivory baby shower', captionAr: 'استقبال مولود عاجي' },
  { id: 'ig4', image: MEDIA_CONFIG.anniversary, position: 'center center', captionEn: 'Candlelit anniversary', captionAr: 'ذكرى زواج بالشموع' },
  { id: 'ig5', image: MEDIA_CONFIG.corporateStage, position: 'center center', captionEn: 'Corporate gala stage', captionAr: 'منصة حفل شركات' },
  { id: 'ig6', image: MEDIA_CONFIG.heroGala, position: '22% 58%', captionEn: 'Champagne balloon art', captionAr: 'فن بالونات الشامبانيا' },
] as const;
