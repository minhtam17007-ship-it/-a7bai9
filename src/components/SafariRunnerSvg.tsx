import type { CharacterKind } from '../data/characters';

interface SafariRunnerSvgProps {
  kind: CharacterKind;
  className?: string;
}

/**
 * Bộ 12 nhân vật hoạt hình châu Phi dễ thương (quay mặt sang phải hướng về đích).
 * Thiết kế vector sắc nét, nổi bật trên nền sa mạc và xa van, hiển thị tốt trên máy chiếu.
 */
export function SafariRunnerSvg({ kind, className = 'w-12 h-10' }: SafariRunnerSvgProps) {
  switch (kind) {
    case 'lion':
      return (
        <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
          <path d="M9 28 Q2 24 5 18" stroke="#D97706" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="5" cy="17" r="3" fill="#92400E" />
          <ellipse cx="26" cy="31" rx="15" ry="10" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
          <path d="M17 38 L14 48 M24 39 L22 48 M32 39 L34 48 M38 37 L42 47" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <circle cx="42" cy="24" r="12" fill="#B45309" stroke="#78350F" strokeWidth="2" />
          <circle cx="44" cy="24" r="8.5" fill="#FBBF24" stroke="#78350F" strokeWidth="1.6" />
          <circle cx="38" cy="16" r="3" fill="#FBBF24" stroke="#78350F" strokeWidth="1.6" />
          <circle cx="47" cy="22" r="1.6" fill="#2A1D13" />
          <polygon points="51,25 48.5,27.5 53,27.5" fill="#78350F" />
          <path d="M48 29 Q51 31 53 28.5" stroke="#78350F" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'giraffe':
      return (
        <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
          <path d="M11 31 L6 36" stroke="#B45309" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="24" cy="32" rx="13" ry="8" fill="#FACC15" stroke="#854D0E" strokeWidth="2" />
          <path d="M17 38 L14 49 M22 39 L21 49 M30 39 L32 49 M34 38 L38 48" stroke="#854D0E" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M32 28 L42 10 L48 12 L38 31 Z" fill="#FACC15" stroke="#854D0E" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="20" cy="31" r="2.3" fill="#B45309" />
          <circle cx="27" cy="33" r="2" fill="#B45309" />
          <circle cx="39" cy="21" r="1.8" fill="#B45309" />
          <line x1="43" y1="8" x2="42" y2="3" stroke="#854D0E" strokeWidth="2" />
          <circle cx="42" cy="3" r="2" fill="#B45309" />
          <line x1="46" y1="9" x2="47" y2="4" stroke="#854D0E" strokeWidth="2" />
          <circle cx="47" cy="4" r="2" fill="#B45309" />
          <ellipse cx="48" cy="12" rx="8" ry="5" fill="#FDE047" stroke="#854D0E" strokeWidth="2" />
          <ellipse cx="53" cy="13" rx="3" ry="2.2" fill="#F59E0B" />
          <circle cx="46.5" cy="10.8" r="1.4" fill="#2A1D13" />
        </svg>
      );

    case 'zebra':
      return (
        <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
          <path d="M10 27 L4 33" stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="26" cy="30" rx="15" ry="9.5" fill="#F8FAFC" stroke="#1F2937" strokeWidth="2" />
          <path d="M18 22 L19 36 M24 21 L25 38 M30 22 L29 37 M35 23 L34 33" stroke="#1F2937" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M17 38 L14 49 M23 39 L22 49 M31 39 L33 49 M36 37 L40 48" stroke="#1F2937" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M34 25 L43 13 L50 18 L41 30 Z" fill="#F8FAFC" stroke="#1F2937" strokeWidth="2" strokeLinejoin="round" />
          <path d="M35 19 L41 11 L43 13" stroke="#1F2937" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <ellipse cx="50" cy="19" rx="8.5" ry="5.5" fill="#F8FAFC" stroke="#1F2937" strokeWidth="2" />
          <ellipse cx="56" cy="20" rx="3.2" ry="3.2" fill="#374151" />
          <circle cx="49" cy="17.5" r="1.5" fill="#111827" />
        </svg>
      );

    case 'elephant':
      return (
        <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
          <path d="M9 27 Q4 29 5 35" stroke="#475569" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <ellipse cx="26" cy="30" rx="16" ry="12" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
          <path d="M16 39 L15 49 M23 40 L22 49 M32 40 L34 49 M38 38 L40 48" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
          <circle cx="44" cy="23" r="10.5" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
          <ellipse cx="38" cy="24" rx="6.5" ry="8.5" fill="#CBD5E1" stroke="#334155" strokeWidth="1.8" />
          <path d="M53 23 Q61 25 58 35 Q56 39 53 36" fill="none" stroke="#94A3B8" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M53 23 Q61 25 58 35 Q56 39 53 36" fill="none" stroke="#334155" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M50 28 Q54 31 56 29" fill="none" stroke="#FFFDF8" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="47.5" cy="20.5" r="1.6" fill="#1E293B" />
        </svg>
      );

    case 'jeep':
      return (
        <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
          <path d="M8 31 L14 21 L37 21 L41 28 L55 29 Q59 29 59 33 L59 40 L7 40 Z" fill="#2B664B" stroke="#163729" strokeWidth="2" strokeLinejoin="round" />
          <rect x="16" y="17" width="18" height="4" rx="1.5" fill="#D97706" stroke="#78350F" strokeWidth="1.5" />
          <polygon points="16,23 34,23 36,28 16,28" fill="#E0F2FE" stroke="#163729" strokeWidth="1.5" />
          <line x1="25" y1="23" x2="25" y2="28" stroke="#163729" strokeWidth="1.5" />
          <rect x="43" y="31" width="12" height="3" rx="1" fill="#FDE68A" />
          <circle cx="57.5" cy="33" r="2.2" fill="#FEF08A" stroke="#78350F" strokeWidth="1" />
          <circle cx="18" cy="40" r="8" fill="#2A1D13" stroke="#111827" strokeWidth="1.5" />
          <circle cx="18" cy="40" r="3.4" fill="#F4E4C1" />
          <circle cx="46" cy="40" r="8" fill="#2A1D13" stroke="#111827" strokeWidth="1.5" />
          <circle cx="46" cy="40" r="3.4" fill="#F4E4C1" />
          <rect x="3" y="29" width="5" height="9" rx="2" fill="#57402C" stroke="#2A1D13" strokeWidth="1.5" />
        </svg>
      );

    case 'cheetah':
      return (
        <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
          <path d="M12 26 Q3 20 6 14" stroke="#F59E0B" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <ellipse cx="28" cy="28" rx="16" ry="7.5" fill="#FBBF24" stroke="#78350F" strokeWidth="2" />
          <path d="M16 33 L9 46 M24 34 L20 47 M36 33 L44 45 M40 31 L50 41" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="20" cy="26" r="1.6" fill="#2A1D13" />
          <circle cx="26" cy="29" r="1.6" fill="#2A1D13" />
          <circle cx="31" cy="25" r="1.6" fill="#2A1D13" />
          <circle cx="36" cy="28" r="1.6" fill="#2A1D13" />
          <ellipse cx="47" cy="20" rx="8.5" ry="6.5" fill="#FBBF24" stroke="#78350F" strokeWidth="2" />
          <circle cx="43" cy="14" r="2.2" fill="#FBBF24" stroke="#78350F" strokeWidth="1.6" />
          <path d="M48 21 Q51 24 53 23" stroke="#2A1D13" strokeWidth="1.5" fill="none" />
          <circle cx="49" cy="18.5" r="1.5" fill="#2A1D13" />
        </svg>
      );

    case 'rhino':
      return (
        <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
          <ellipse cx="27" cy="30" rx="16" ry="11.5" fill="#78716C" stroke="#292524" strokeWidth="2" />
          <path d="M17 39 L15 48 M24 40 L23 48 M33 40 L35 48 M39 38 L42 47" stroke="#292524" strokeWidth="4.8" strokeLinecap="round" />
          <path d="M38 22 L53 24 L56 32 L42 35 Z" fill="#A8A29E" stroke="#292524" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="51,24 59,15 56,26" fill="#FEF3C7" stroke="#292524" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="48,24 51,19 52,25" fill="#FEF3C7" stroke="#292524" strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="44" cy="21" r="2.4" fill="#78716C" stroke="#292524" strokeWidth="1.6" />
          <circle cx="46.5" cy="27" r="1.6" fill="#1C1917" />
        </svg>
      );

    case 'camel':
      return (
        <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
          <path d="M10 30 Q6 32 7 37" stroke="#92400E" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M12 31 Q15 16 25 18 Q31 19 35 28 L42 29 L48 16 L54 19 L46 34 Q30 39 14 35 Z" fill="#D97706" stroke="#78350F" strokeWidth="2" strokeLinejoin="round" />
          <path d="M17 36 L14 48 M23 36 L22 48 M34 36 L36 48 M40 35 L43 47" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
          <ellipse cx="52" cy="18" rx="7" ry="4.5" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
          <circle cx="51" cy="16.8" r="1.4" fill="#2A1D13" />
          <circle cx="46" cy="13.5" r="2" fill="#D97706" stroke="#78350F" strokeWidth="1.4" />
        </svg>
      );

    case 'ostrich':
      return (
        <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
          <path d="M12 24 L20 20 L18 28 Z" fill="#F8FAFC" stroke="#1F2937" strokeWidth="1.5" />
          <ellipse cx="26" cy="27" rx="12" ry="9" fill="#1F2937" stroke="#0F172A" strokeWidth="2" />
          <path d="M22 35 L16 48 L22 48 M28 35 L36 47 L41 47" stroke="#FB923C" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M35 25 Q40 16 44 10" stroke="#FED7AA" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M35 25 Q40 16 44 10" stroke="#9A3412" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <circle cx="46" cy="10" r="5" fill="#FED7AA" stroke="#9A3412" strokeWidth="1.8" />
          <polygon points="50,9 58,11 50,13" fill="#F97316" stroke="#9A3412" strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="47" cy="9" r="1.5" fill="#111827" />
        </svg>
      );

    case 'hippo':
      return (
        <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
          <ellipse cx="26" cy="30" rx="16" ry="12" fill="#9489A8" stroke="#3B3348" strokeWidth="2" />
          <path d="M16 39 L15 48 M24 40 L23 48 M33 40 L35 48 M39 38 L41 47" stroke="#3B3348" strokeWidth="4.8" strokeLinecap="round" />
          <ellipse cx="47" cy="27" rx="11" ry="9" fill="#ACA2BE" stroke="#3B3348" strokeWidth="2" />
          <circle cx="41" cy="18" r="2.6" fill="#9489A8" stroke="#3B3348" strokeWidth="1.6" />
          <ellipse cx="52" cy="30" rx="6" ry="4.5" fill="#D4CEE0" stroke="#3B3348" strokeWidth="1.4" />
          <circle cx="53.5" cy="28.5" r="1.2" fill="#3B3348" />
          <circle cx="46" cy="23.5" r="1.5" fill="#1F1926" />
        </svg>
      );

    case 'antelope':
      return (
        <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
          <path d="M12 29 L6 26" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="27" cy="30" rx="14" ry="8" fill="#CA8A04" stroke="#713F12" strokeWidth="2" />
          <path d="M18 36 L12 48 M24 37 L22 48 M33 36 L37 48 M37 35 L45 45" stroke="#713F12" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M35 27 L44 15 L49 18 L40 30 Z" fill="#CA8A04" stroke="#713F12" strokeWidth="2" strokeLinejoin="round" />
          <path d="M44 13 Q40 4 35 6 M47 13 Q45 3 41 4" stroke="#422006" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <ellipse cx="50" cy="17" rx="7.5" ry="4.8" fill="#EAB308" stroke="#713F12" strokeWidth="2" />
          <circle cx="49.5" cy="16" r="1.4" fill="#2A1D13" />
        </svg>
      );

    case 'gorilla':
    default:
      return (
        <svg viewBox="0 0 64 52" className={className} aria-hidden="true">
          <ellipse cx="26" cy="30" rx="14" ry="12" fill="#374151" stroke="#111827" strokeWidth="2" />
          <ellipse cx="28" cy="33" rx="8" ry="6" fill="#6B7280" />
          <path d="M17 38 L15 48 M25 40 L26 48 M36 33 L41 47" stroke="#111827" strokeWidth="5.2" strokeLinecap="round" />
          <circle cx="41" cy="21" r="9.5" fill="#374151" stroke="#111827" strokeWidth="2" />
          <ellipse cx="44.5" cy="22.5" rx="6" ry="5.5" fill="#9CA3AF" stroke="#111827" strokeWidth="1.4" />
          <circle cx="45" cy="20.5" r="1.5" fill="#111827" />
          <path d="M44 25 Q47 26.5 48.5 25" stroke="#111827" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        </svg>
      );
  }
}
