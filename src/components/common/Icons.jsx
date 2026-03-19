/* Single source for all SVG icons used across the site */
const Icon = ({ children, size = 22, ...props }) => (
  <svg
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
    {...props}
  >
    {children}
  </svg>
)

export const IcMenu     = (p) => <Icon {...p}><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></Icon>
export const IcX        = (p) => <Icon {...p}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></Icon>
export const IcChevDown = (p) => <Icon size={14} {...p}><polyline points="4 6 8 10 12 6"/></Icon>
export const IcChevUp   = (p) => <Icon size={14} {...p}><polyline points="4 10 8 6 12 10"/></Icon>
export const IcChevR    = (p) => <Icon size={16} {...p}><polyline points="6 4 12 8 6 12"/></Icon>
export const IcPhone    = (p) => <Icon {...p}><path d="M22 16.92v3a2 2 0 01-2.18 2A19.79 19.79 0 012 4.16 2 2 0 014 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></Icon>
export const IcMail     = (p) => <Icon {...p}><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,4 12,13 22,4"/></Icon>
export const IcMapPin   = (p) => <Icon {...p}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></Icon>
export const IcStar     = (p) => <Icon size={16} fill="#C9A84C" stroke="#C9A84C" strokeWidth="1" {...p}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></Icon>
export const IcCheck    = (p) => <Icon size={16} stroke="#C9A84C" strokeWidth="2.5" {...p}><polyline points="20 6 9 17 4 12"/></Icon>
export const IcArrowR   = (p) => <Icon {...p}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></Icon>
export const IcGlobe    = (p) => <Icon size={28} {...p}><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></Icon>
export const IcPlane    = (p) => <Icon size={28} {...p}><path d="M17.8 19.2L16 11l3.5-3.5A2 2 0 0017 4l-3.5 3.5L5 5.2 3.3 6.9l6.1 4-1.8 3.5-2.5.5-.6 1.8 4.5 2.5 2.5 4.5 1.8-.6.5-2.5 3.5-1.8 4 6.1 1.7-1.7z"/></Icon>
export const IcCompass  = (p) => <Icon size={28} {...p}><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></Icon>
export const IcHotel    = (p) => <Icon size={28} {...p}><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></Icon>
export const IcShield   = (p) => <Icon size={28} {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></Icon>
export const IcPassport = (p) => <Icon size={28} {...p}><rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="11" r="3"/><line x1="8" y1="17" x2="16" y2="17"/><line x1="8" y1="6" x2="10" y2="6"/></Icon>
export const IcUsers    = (p) => <Icon size={28} {...p}><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></Icon>
export const IcAward    = (p) => <Icon size={28} {...p}><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></Icon>
export const IcHeart    = (p) => <Icon size={28} {...p}><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z"/></Icon>
export const IcClock    = (p) => <Icon size={28} {...p}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></Icon>
export const IcCalendar = (p) => <Icon size={18} {...p}><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></Icon>

export const IcWA = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="white">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

/* Map icon key → component for data-driven rendering */
export const ICON_MAP = {
  globe:    IcGlobe,
  plane:    IcPlane,
  compass:  IcCompass,
  hotel:    IcHotel,
  shield:   IcShield,
  passport: IcPassport,
  users:    IcUsers,
  award:    IcAward,
  heart:    IcHeart,
  clock:    IcClock,
}
