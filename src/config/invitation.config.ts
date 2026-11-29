import type {
  Invitation,
  InvitationAudience,
  InvitationOrnament,
  InvitationPageLayout,
  InvitationRecipient,
  InvitationStatus,
  InvitationTheme,
  InvitationType,
  RsvpStatus,
} from '../types'

export const INVITATION_TYPE_LABELS: Record<InvitationType, string> = {
  'parent-meeting': 'جلسه اولیا و مربیان',
  ceremony: 'جشن و مراسم',
  election: 'انتخابات شورا/انجمن',
  'report-card': 'اعلام نتایج و کارنامه',
  'field-trip': 'اردو و بازدید',
  general: 'دعوت‌نامه عمومی',
}

export const INVITATION_TYPES: InvitationType[] = [
  'parent-meeting',
  'ceremony',
  'election',
  'report-card',
  'field-trip',
  'general',
]

export const INVITATION_AUDIENCE_LABELS: Record<InvitationAudience, string> = {
  parents: 'اولیای دانش‌آموزان',
  teachers: 'همکاران (معلمان)',
  students: 'دانش‌آموزان',
  general: 'عمومی (بدون فهرست مدعوین)',
}

export const INVITATION_AUDIENCES: InvitationAudience[] = ['parents', 'teachers', 'students', 'general']

export const INVITATION_STATUS_LABELS: Record<InvitationStatus, string> = {
  draft: 'پیش‌نویس',
  sent: 'ارسال‌شده',
  closed: 'پایان‌یافته',
}

export const INVITATION_STATUS_BADGE_CLASSES: Record<InvitationStatus, string> = {
  draft: 'bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300',
  sent: 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  closed: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
}

export const RSVP_STATUS_LABELS: Record<RsvpStatus, string> = {
  pending: 'در انتظار پاسخ',
  attending: 'حضور دارد',
  declined: 'حضور ندارد',
}

export const RSVP_STATUSES: RsvpStatus[] = ['pending', 'attending', 'declined']

export const RSVP_BADGE_CLASSES: Record<RsvpStatus, string> = {
  pending: 'bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300',
  attending: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  declined: 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300',
}

/** رنگ‌ها inline هستند (نه کلاس Tailwind) تا در چاپ/PDF هم دقیقاً همین رنگ‌ها بیایند. */
export interface InvitationThemeStyle {
  label: string
  accent: string
  secondary: string
  border: string
  borderRadius: string
  headerBg: string
  headerColor: string
  soft: string
  cardBg: string
  defaultOrnament: Exclude<InvitationOrnament, 'auto'>
}

export const INVITATION_THEMES: Record<InvitationTheme, InvitationThemeStyle> = {
  classic: {
    label: 'کلاسیک',
    accent: '#262b3d',
    secondary: '#64748b',
    border: '3px double #262b3d',
    borderRadius: '4px',
    headerBg: 'transparent',
    headerColor: '#262b3d',
    soft: '#f6f7f9',
    cardBg: '#ffffff',
    defaultOrnament: 'none',
  },
  modern: {
    label: 'مدرن',
    accent: '#1c5fe0',
    secondary: '#60a5fa',
    border: '1.5px solid #93c5fd',
    borderRadius: '10px',
    headerBg: '#1c5fe0',
    headerColor: '#ffffff',
    soft: '#eef6ff',
    cardBg: '#ffffff',
    defaultOrnament: 'none',
  },
  festive: {
    label: 'جشن و شادی',
    accent: '#b45309',
    secondary: '#f59e0b',
    border: '2.5px solid #d97706',
    borderRadius: '12px',
    headerBg: '#fef3c7',
    headerColor: '#92400e',
    soft: '#fffbeb',
    cardBg: '#ffffff',
    defaultOrnament: 'stars',
  },
  'floral-rose': {
    label: 'گل‌دار رز',
    accent: '#be185d',
    secondary: '#15803d',
    border: '2px solid #f9a8d4',
    borderRadius: '12px',
    headerBg: '#fdf2f8',
    headerColor: '#9d174d',
    soft: '#fff1f2',
    cardBg: '#ffffff',
    defaultOrnament: 'flower-top',
  },
  'floral-spring': {
    label: 'بهاری و شکوفه',
    accent: '#0f766e',
    secondary: '#e11d48',
    border: '2px solid #99f6e4',
    borderRadius: '12px',
    headerBg: 'transparent',
    headerColor: '#115e59',
    soft: '#f0fdfa',
    cardBg: '#ffffff',
    defaultOrnament: 'flower-both',
  },
  'floral-botanical': {
    label: 'باغ و برگ',
    accent: '#15803d',
    secondary: '#ca8a04',
    border: '2px solid #86efac',
    borderRadius: '10px',
    headerBg: '#f0fdf4',
    headerColor: '#166534',
    soft: '#f7fee7',
    cardBg: '#ffffff',
    defaultOrnament: 'flower-bottom',
  },
  tazhib: {
    label: 'سنتی و تذهیب',
    accent: '#0e7490',
    secondary: '#b45309',
    border: '3px double #0e7490',
    borderRadius: '6px',
    headerBg: '#ecfeff',
    headerColor: '#155e75',
    soft: '#fefce8',
    cardBg: '#ffffff',
    defaultOrnament: 'tazhib',
  },
  'royal-gold': {
    label: 'رسمی طلایی',
    accent: '#854d0e',
    secondary: '#ca8a04',
    border: '3px double #ca8a04',
    borderRadius: '6px',
    headerBg: '#1e293b',
    headerColor: '#fef08a',
    soft: '#fefce8',
    cardBg: '#ffffff',
    defaultOrnament: 'flower-corners',
  },
  'kids-joy': {
    label: 'کودکانه و شاد',
    accent: '#0284c7',
    secondary: '#f97316',
    border: '2px dashed #38bdf8',
    borderRadius: '14px',
    headerBg: '#e0f2fe',
    headerColor: '#0369a1',
    soft: '#fff7ed',
    cardBg: '#ffffff',
    defaultOrnament: 'stars',
  },
}

export const INVITATION_THEME_KEYS: InvitationTheme[] = [
  'classic',
  'modern',
  'festive',
  'floral-rose',
  'floral-spring',
  'floral-botanical',
  'tazhib',
  'royal-gold',
  'kids-joy',
]

export const INVITATION_ORNAMENT_LABELS: Record<InvitationOrnament, string> = {
  auto: 'پیش‌فرض قالب',
  none: 'ساده (بدون طرح)',
  'flower-top': 'گل در بالا',
  'flower-bottom': 'گل در پایین',
  'flower-both': 'گل بالا و پایین',
  'flower-corners': 'گل در گوشه‌ها',
  tazhib: 'نقش سنتی / تذهیب',
  stars: 'ستاره و جشن',
}

export const INVITATION_ORNAMENTS: InvitationOrnament[] = [
  'auto',
  'none',
  'flower-top',
  'flower-bottom',
  'flower-both',
  'flower-corners',
  'tazhib',
  'stars',
]

export interface InvitationPageLayoutOption {
  value: InvitationPageLayout
  label: string
  shortLabel: string
  perPage: number
  cols: number
  rows: number
  cellHeightMm: number
}

export const INVITATION_PAGE_LAYOUTS: InvitationPageLayoutOption[] = [
  { value: 'full', label: '۱ تا در یک برگه (تمام‌صفحه)', shortLabel: '۱ در برگه', perPage: 1, cols: 1, rows: 1, cellHeightMm: 274 },
  { value: 'half', label: '۲ تا در یک برگه', shortLabel: '۲ در برگه', perPage: 2, cols: 1, rows: 2, cellHeightMm: 137 },
  { value: 'quarter', label: '۴ تا در یک برگه', shortLabel: '۴ در برگه', perPage: 4, cols: 2, rows: 2, cellHeightMm: 137 },
  { value: 'sixth', label: '۶ تا در یک برگه', shortLabel: '۶ در برگه', perPage: 6, cols: 2, rows: 3, cellHeightMm: 91 },
  { value: 'eighth', label: '۸ تا در یک برگه', shortLabel: '۸ در برگه', perPage: 8, cols: 2, rows: 4, cellHeightMm: 68.5 },
]

export const INVITATION_PAGE_LAYOUT_MAP: Record<InvitationPageLayout, InvitationPageLayoutOption> = Object.fromEntries(
  INVITATION_PAGE_LAYOUTS.map((opt) => [opt.value, opt]),
) as Record<InvitationPageLayout, InvitationPageLayoutOption>

export interface InvitationPreset {
  title: string
  audience: InvitationAudience
  body: string
  agenda: string[]
  requirements: string[]
  requireRsvp: boolean
}

/**
 * متن‌های پیش‌فرض هر نوع دعوت‌نامه. جاگذاری‌ها با {{...}} نوشته می‌شوند و هنگام
 * نمایش/چاپ برای هر مدعو جداگانه جایگزین می‌شوند (خطاب در بالای کارت خودکار
 * اضافه می‌شود، پس لازم نیست در متن بیاید).
 */
export const INVITATION_PRESETS: Record<InvitationType, InvitationPreset> = {
  'parent-meeting': {
    title: 'جلسه اولیا و مربیان',
    audience: 'parents',
    body:
      'با سلام و احترام،\n' +
      'بدین‌وسیله از شما دعوت می‌شود در «{{عنوان}}» که در تاریخ {{تاریخ}} ساعت {{ساعت}} در {{مکان}} برگزار می‌شود حضور به هم رسانید.\n' +
      'مشارکت شما در کنار مجموعه‌ی مدرسه، نقش مهمی در پیشرفت تحصیلی و تربیتی {{نام_دانش‌آموز}} دارد.',
    agenda: ['استقبال و ثبت حضور', 'گزارش وضعیت تحصیلی و تربیتی', 'پرسش و پاسخ با معلمان'],
    requirements: [],
    requireRsvp: true,
  },
  ceremony: {
    title: 'جشن و مراسم',
    audience: 'parents',
    body:
      'با سلام و احترام،\n' +
      'مفتخریم که شما را به «{{عنوان}}» در تاریخ {{تاریخ}} ساعت {{ساعت}} در {{مکان}} دعوت کنیم.\n' +
      'حضور گرم شما مایه‌ی دلگرمی ماست.',
    agenda: [],
    requirements: [],
    requireRsvp: false,
  },
  election: {
    title: 'انتخابات شورا و انجمن اولیا',
    audience: 'parents',
    body:
      'با سلام و احترام،\n' +
      'به اطلاع می‌رساند «{{عنوان}}» در تاریخ {{تاریخ}} ساعت {{ساعت}} در {{مکان}} برگزار می‌شود.\n' +
      'مشارکت شما در انتخاب نمایندگان، نقش مهمی در پیشبرد امور مدرسه دارد.',
    agenda: [],
    requirements: ['همراه داشتن کارت شناسایی'],
    requireRsvp: false,
  },
  'report-card': {
    title: 'تحویل کارنامه',
    audience: 'parents',
    body:
      'با سلام و احترام،\n' +
      'کارنامه‌ی تحصیلی {{نام_دانش‌آموز}} ({{پایه}}) در تاریخ {{تاریخ}} ساعت {{ساعت}} در {{مکان}} تحویل داده می‌شود.\n' +
      'حضور ولی دانش‌آموز الزامی است.',
    agenda: [],
    requirements: ['همراه داشتن کارت شناسایی ولی'],
    requireRsvp: false,
  },
  'field-trip': {
    title: 'اردو و بازدید',
    audience: 'parents',
    body:
      'با سلام و احترام،\n' +
      'اردوی «{{عنوان}}» در تاریخ {{تاریخ}} با حرکت از مدرسه در ساعت {{ساعت}} برگزار می‌شود.\n' +
      'لطفاً رضایت‌نامه‌ی شرکت {{نام_دانش‌آموز}} را حداکثر تا {{مهلت_پاسخ}} تکمیل و به مدرسه تحویل دهید.',
    agenda: [],
    requirements: ['لباس و کفش مناسب', 'همراه داشتن ناهار و آب'],
    requireRsvp: true,
  },
  general: {
    title: '',
    audience: 'general',
    body:
      'با سلام و احترام،\n' +
      'از شما دعوت می‌شود در «{{عنوان}}» در تاریخ {{تاریخ}} ساعت {{ساعت}} در {{مکان}} حضور به هم رسانید.',
    agenda: [],
    requirements: [],
    requireRsvp: false,
  },
}

export function createEmptyInvitation(): Invitation {
  const now = Date.now()
  const preset = INVITATION_PRESETS['parent-meeting']
  return {
    id: crypto.randomUUID(),
    title: preset.title,
    schoolName: '',
    type: 'parent-meeting',
    audience: preset.audience,
    theme: 'modern',
    ornament: 'auto',
    status: 'draft',
    body: preset.body,
    agenda: [...preset.agenda],
    requirements: [...preset.requirements],
    eventDate: '',
    eventTime: '',
    location: '',
    rsvpDeadline: '',
    contactPhone: '',
    senderName: '',
    senderTitle: 'مدیر مدرسه',
    targetGrades: [],
    requireRsvp: preset.requireRsvp,
    showRsvpSlip: preset.requireRsvp,
    recipients: [],
    sentDate: '',
    createdAt: now,
    updatedAt: now,
  }
}

export function createCustomRecipient(name: string): InvitationRecipient {
  return {
    id: crypto.randomUUID(),
    kind: 'custom',
    refId: null,
    name,
    grade: null,
    rsvp: 'pending',
    guestsCount: 0,
    note: '',
  }
}
