import type { IconBaseProps, IconType } from 'react-icons'
import {
  LuSun,
  LuMoon,
  LuCheck,
  LuX,
  LuMail,
  LuPhone,
  LuMapPin,
  LuMessageCircle,
  LuCamera,
  LuMusic,
  LuBookOpen,
  LuBriefcase,
  LuGlobe,
  LuUsers,
  LuClipboardList,
  LuPaperclip,
  LuRefreshCw,
  LuTarget,
  LuTrendingUp,
  LuMicroscope,
  LuPenLine,
  LuPartyPopper,
  LuScroll,
  LuCalculator,
  LuLandmark,
  LuScale,
  LuCircleCheck,
  LuCircleX,
  LuGraduationCap,
  LuMegaphone,
  LuBadgeCheck,
  LuHandshake,
  LuChartColumn,
  LuMic,
  LuFileText,
  LuArrowRight,
  LuArrowLeft,
  LuHourglass,
  LuNotebookPen,
  LuEye,
  LuSparkles,
  LuTelescope,
} from 'react-icons/lu'
import { FaWhatsapp, FaLinkedin, FaInstagram, FaFacebook } from 'react-icons/fa6'
import { SiTiktok } from 'react-icons/si'

// Icônes sémantiques de l'application. Les valeurs des tableaux de contenu
// doivent utiliser ces clés plutôt que des emojis ou du SVG en dur.
export const ICONS = {
  sun: LuSun,
  moon: LuMoon,
  check: LuCheck,
  x: LuX,
  mail: LuMail,
  phone: LuPhone,
  mapPin: LuMapPin,
  message: LuMessageCircle,
  camera: LuCamera,
  music: LuMusic,
  book: LuBookOpen,
  briefcase: LuBriefcase,
  globe: LuGlobe,
  users: LuUsers,
  clipboard: LuClipboardList,
  paperclip: LuPaperclip,
  refresh: LuRefreshCw,
  target: LuTarget,
  trendingUp: LuTrendingUp,
  microscope: LuMicroscope,
  pen: LuPenLine,
  party: LuPartyPopper,
  scroll: LuScroll,
  calculator: LuCalculator,
  landmark: LuLandmark,
  scale: LuScale,
  checkCircle: LuCircleCheck,
  circleX: LuCircleX,
  graduation: LuGraduationCap,
  megaphone: LuMegaphone,
  badgeCheck: LuBadgeCheck,
  handshake: LuHandshake,
  chart: LuChartColumn,
  mic: LuMic,
  fileText: LuFileText,
  arrowRight: LuArrowRight,
  arrowLeft: LuArrowLeft,
  hourglass: LuHourglass,
  notebookPen: LuNotebookPen,
  eye: LuEye,
  sparkles: LuSparkles,
  telescope: LuTelescope,
  whatsapp: FaWhatsapp,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  facebook: FaFacebook,
  tiktok: SiTiktok,
} as const satisfies Record<string, IconType>

export type IconName = keyof typeof ICONS

// Tons de couleur : ils se résolvent via les variables CSS définies dans
// index.css, qui basculent automatiquement selon data-theme="dark".
export type IconTone = 'primary' | 'accent' | 'muted' | 'subtle' | 'white' | 'success' | 'danger' | 'inherit'

const TONE_COLORS: Record<IconTone, string> = {
  primary: 'var(--icon-primary)',
  accent: 'var(--icon-accent)',
  muted: 'var(--icon-muted)',
  subtle: 'var(--icon-subtle)',
  white: '#FFFFFF',
  success: '#059669',
  danger: '#DC2626',
  inherit: 'currentColor',
}

interface IconProps extends Omit<IconBaseProps, 'color'> {
  name: IconName
  tone?: IconTone
  color?: string
}

export function Icon({ name, size = 24, tone = 'primary', color, className = '', ...rest }: IconProps) {
  const Cmp = ICONS[name]
  return (
    <Cmp
      size={size}
      color={color ?? TONE_COLORS[tone]}
      className={`ajfic-icon ${className}`}
      aria-hidden="true"
      {...rest}
    />
  )
}
