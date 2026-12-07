import type { SkillIconId } from '@/data/profile';

interface IconProps {
  className?: string;
}

/* ============================================================================
 * Social & Contact Icons
 * ========================================================================== */

export function MailColorSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="4.5" width="19" height="15" rx="3.5" fill="#EA4335" />
      <path
        d="m4.5 7 7.5 5.5L19.5 7"
        stroke="#FFFFFF"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LinkedInSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#0A66C2" />
      <path
        d="M8 10.5v6M8 7.5v.01M12 16.5v-6m0 2c0-1.38 1-2 2.2-2 1.25 0 2.3.8 2.3 2.5v3.5"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GitHubSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2.5C6.75 2.5 2.5 6.76 2.5 12.02c0 4.21 2.72 7.77 6.5 9.03.47.09.65-.21.65-.46 0-.23-.01-.98-.01-1.78-2.39.44-3.01-.58-3.2-1.12-.11-.28-.58-1.13-.99-1.36-.34-.18-.82-.63-.01-.64.76-.01 1.3.7 1.48.99.87 1.46 2.25 1.05 2.81.8.09-.63.34-1.05.62-1.29-2.12-.24-4.34-1.06-4.34-4.72 0-1.04.37-1.9.98-2.57-.1-.24-.43-1.22.09-2.54 0 0 .8-.26 2.63.98a9.06 9.06 0 0 1 4.78 0c1.82-1.24 2.62-.98 2.62-.98.52 1.32.19 2.3.09 2.54.61.67.98 1.52.98 2.57 0 3.67-2.23 4.48-4.35 4.72.35.3.65.88.65 1.78 0 1.29-.01 2.33-.01 2.65 0 .25.17.55.65.46A9.53 9.53 0 0 0 21.5 12.02C21.5 6.76 17.25 2.5 12 2.5Z"
      />
    </svg>
  );
}

export function LeetCodeSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M14.2 4.5 7.4 11.3a3.1 3.1 0 0 0 0 4.4l3.5 3.5a3.1 3.1 0 0 0 4.4 0l2.1-2.1"
        stroke="#FFA116"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 7.7 13.7 5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M11.5 13.5H19"
        stroke="#B3B3B3"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function XSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function MediumSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <circle cx="7.1" cy="12" r="4.6" />
      <ellipse cx="15.1" cy="12" rx="2.3" ry="4.3" />
      <ellipse cx="19.9" cy="12" rx="1.05" ry="3.9" />
    </svg>
  );
}

export function PinterestSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9.5" fill="#E60023" />
      <path
        transform="translate(12 12) scale(0.95) translate(-12 -12)"
        d="M8.356 21.312c-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.176-4.068-2.845 0-4.516 2.135-4.516 4.34 0 .859.331 1.781.745 2.281a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621A10 10 0 0 1 8.356 21.312Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/* ============================================================================
 * Languages
 * ========================================================================== */

export function JavaScriptSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
      <path
        d="M10.8 11.2v5.3c0 1.1-.6 1.7-1.6 1.7-.7 0-1.2-.3-1.6-.8M17.3 12.2c-.3-.5-.9-.8-1.5-.8-.9 0-1.5.5-1.5 1.2 0 .8.6 1.1 1.7 1.5 1.2.4 1.9.9 1.9 2 0 1.2-1 2-2.4 2-1.1 0-2-.4-2.5-1.2"
        stroke="#171717"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TypeScriptSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
      <path
        d="M6.8 11.5h4.4M9 11.5v6.2M17.5 12.3c-.4-.5-1-.8-1.6-.8-.9 0-1.5.4-1.5 1.1 0 .8.6 1 1.6 1.4 1.2.4 1.9.9 1.9 2 0 1.1-.9 1.8-2.2 1.8-1 0-1.8-.4-2.3-1"
        stroke="#FFFFFF"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PythonSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M11.9 3C8.8 3 9 4.4 9 4.4v1.5h3v.5H7.2S5 6.1 5 9.3c0 3.2 1.9 3.1 1.9 3.1h1.2v-1.6s-.1-1.9 1.8-1.9h3.2s1.8 0 1.8-1.7V4.6S15.2 3 11.9 3Z"
        fill="#3776AB"
      />
      <circle cx="10.4" cy="4.7" r="0.65" fill="#FFFFFF" />
      <path
        d="M12.1 21c3.1 0 2.9-1.4 2.9-1.4v-1.5h-3v-.5h4.8s2.2.3 2.2-2.9c0-3.2-1.9-3.1-1.9-3.1h-1.2v1.6s.1 1.9-1.8 1.9h-3.2s-1.8 0-1.8 1.7v2.6S8.8 21 12.1 21Z"
        fill="#FFD43B"
      />
      <circle cx="13.6" cy="19.3" r="0.65" fill="#171717" />
    </svg>
  );
}

export function JavaSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M9.5 4.2c1 1.1-.8 2 .2 3.1M13 3.5c1.1 1.3-.9 2.3.2 3.6"
        stroke="#EA2D2E"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M6.5 10h9.5v4.2a4.75 4.75 0 0 1-9.5 0V10Z"
        stroke="#5382A1"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M16 10.8h1.4a1.8 1.8 0 0 1 0 3.6H16M5.5 20.2c3.5.9 9.5.9 13 0"
        stroke="#5382A1"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SqlSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <ellipse cx="12" cy="6.2" rx="7" ry="2.7" stroke="#38BDF8" strokeWidth="1.65" />
      <path
        d="M5 6.2v11.6c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7V6.2"
        stroke="#38BDF8"
        strokeWidth="1.65"
      />
      <path
        d="M5 10.2c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7M5 14.1c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7"
        stroke="#38BDF8"
        strokeWidth="1.35"
        opacity="0.7"
      />
    </svg>
  );
}

/* ============================================================================
 * Frontend
 * ========================================================================== */

export function ReactSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="2" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#61DAFB" strokeWidth="1.4" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
    </svg>
  );
}

export function NextJsSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M9 15.8V8.5l7.8 9.8M15 8.5v4.2"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ReactNativeSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <rect x="6.5" y="2.8" width="11" height="18.4" rx="2.4" stroke="#61DAFB" strokeWidth="1.5" />
      <circle cx="12" cy="11.5" r="1.35" fill="#61DAFB" />
      <ellipse cx="12" cy="11.5" rx="4.2" ry="1.8" stroke="#61DAFB" strokeWidth="1.15" />
      <ellipse cx="12" cy="11.5" rx="4.2" ry="1.8" transform="rotate(60 12 11.5)" stroke="#61DAFB" strokeWidth="1.15" />
      <ellipse cx="12" cy="11.5" rx="4.2" ry="1.8" transform="rotate(120 12 11.5)" stroke="#61DAFB" strokeWidth="1.15" />
    </svg>
  );
}

export function ExpoSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4.5 18.2 10.7 6.2c.5-.9 2.1-.9 2.6 0l6.2 12"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m8.2 18.2 3.8-7.2 3.8 7.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.65"
      />
    </svg>
  );
}

export function TailwindSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M7 9.8c1-3.1 3-4.6 5.8-4.6 3.5 0 4 2.6 5.7 3 1.2.3 2.2-.2 3-1.4-.9 3.1-2.8 4.6-5.7 4.6-3.5 0-4-2.6-5.7-3-1.2-.3-2.2.2-3.1 1.4ZM2.5 15.8c1-3.1 3-4.6 5.8-4.6 3.5 0 4 2.6 5.7 3 1.2.3 2.2-.2 3-1.4-.9 3.1-2.8 4.6-5.7 4.6-3.5 0-4-2.6-5.7-3-1.2-.3-2.2.2-3.1 1.4Z"
        fill="#06B6D4"
      />
    </svg>
  );
}

export function Html5Svg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path d="M4 3.5h16l-1.5 15.2L12 20.8l-6.5-2.1L4 3.5Z" fill="#E34F26" />
      <path
        d="M15.8 7.5H8.5l.4 4h6.4l-.4 4.2-2.9.9-2.9-.9-.2-2"
        stroke="#FFFFFF"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Css3Svg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path d="M4 3.5h16l-1.5 15.2L12 20.8l-6.5-2.1L4 3.5Z" fill="#1572B6" />
      <path
        d="M8.3 7.5h7.4l-.3 3.7H9.2m6.1 0-.4 4.4-2.9.9-2.9-.9-.2-1.8"
        stroke="#FFFFFF"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ============================================================================
 * Backend
 * ========================================================================== */

export function NodeJsSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z"
        fill="#5FA04E"
      />
      <path
        d="M9.6 14.8V9.2l4.8 5.6V9.2"
        stroke="#FFFFFF"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ExpressSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <rect x="2.5" y="4.5" width="19" height="15" rx="3.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M6.5 12h4.2c0-1.6-.9-2.5-2.1-2.5-1.3 0-2.2 1-2.2 2.5s.9 2.5 2.2 2.5c.8 0 1.4-.3 1.8-.8M13 9.7l4 4.6M17 9.7l-4 4.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FastApiSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="9.5" fill="#009688" />
      <path
        d="M13 6.2 8.2 13h3.6l-.8 4.8L15.8 11h-3.6l.8-4.8Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function RestApiSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M8.5 7.5 4.2 12l4.3 4.5M15.5 7.5 19.8 12l-4.3 4.5M13.2 6.5l-2.4 11"
        stroke="#38BDF8"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WebSocketsSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M7 8.5h10M14.5 5.8 17.5 8.5l-3 2.7M17 15.5H7M9.5 12.8 6.5 15.5l3 2.7"
        stroke="#22C55E"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function JwtSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path d="M12 3v18" stroke="#D63AFF" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M4.2 7.5 19.8 16.5" stroke="#00B9F1" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M19.8 7.5 4.2 16.5" stroke="#FB015B" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function OAuthSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 3.2 19 6.2v5.4c0 4.5-3 8.2-7 9.4-4-1.2-7-4.9-7-9.4V6.2l7-3Z"
        stroke="#38BDF8"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11.5" r="2.3" stroke="#38BDF8" strokeWidth="1.6" />
    </svg>
  );
}

export function AsgiSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <rect x="3.5" y="4.5" width="17" height="4.2" rx="1.3" stroke="#009688" strokeWidth="1.55" />
      <rect x="3.5" y="10" width="17" height="4.2" rx="1.3" stroke="#2DD4BF" strokeWidth="1.55" />
      <rect x="3.5" y="15.5" width="17" height="4.2" rx="1.3" stroke="#5EEAD4" strokeWidth="1.55" />
    </svg>
  );
}

/* ============================================================================
 * Databases
 * ========================================================================== */

export function PostgreSqlSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 4.5c-4.1 0-6.8 2.6-6.8 6.4 0 2.9 1.6 5.2 4.2 5.9v2.7c0 .8.6 1.5 1.4 1.5h1.5c.9 0 1.6-.7 1.6-1.6v-2.6c2.8-.7 4.9-3 4.9-6 0-3.7-2.8-6.3-6.8-6.3Z"
        stroke="#4169E1"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="10.2" cy="9.5" r="0.9" fill="#4169E1" />
      <circle cx="14.2" cy="9.5" r="0.9" fill="#4169E1" />
      <path d="M12 12v4.5" stroke="#4169E1" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function MongoDbSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 3s4.8 4.4 4.8 10.2c0 3.7-2.2 6.1-4.8 7.5-2.6-1.4-4.8-3.8-4.8-7.5C7.2 7.4 12 3 12 3Z"
        fill="#47A248"
      />
      <path d="M12 9.5v11.7" stroke="#E5F6E5" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}

export function MySqlSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4.5 16.5c2-4.8 5.2-8.8 9.2-9.8 2.2-.5 4.2.5 5.3 2.5-1.8-.3-3.1.4-3.6 1.7 1.2.4 2.5 1.4 3.2 3.1-2.6-.5-4.4.4-5.7 2.2"
        stroke="#00758F"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M16.5 18.5h-11" stroke="#F29111" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function RedisSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path d="m12 4.2 8 3.6-8 3.6-8-3.6 8-3.6Z" fill="#DC382D" />
      <path d="m4 11.8 8 3.6 8-3.6" stroke="#DC382D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m4 15.8 8 3.6 8-3.6" stroke="#DC382D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PrismaSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12.8 3.3 5 15.8l5.8 4.8L19 17.8 12.8 3.3Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M12.8 3.8v16.5" stroke="currentColor" strokeWidth="1.4" opacity="0.65" />
    </svg>
  );
}

/* ============================================================================
 * DevOps & Cloud
 * ========================================================================== */

export function DockerSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M5 10h2.5v2.4H5V10Zm3.2 0h2.5v2.4H8.2V10Zm3.2 0h2.5v2.4h-2.5V10Zm-3.2-3h2.5v2.4H8.2V7Zm3.2 0h2.5v2.4h-2.5V7Z"
        fill="#2496ED"
      />
      <path
        d="M3.2 13.5h13.5c.8-1.4 2-2 3.3-1.8.4.8.2 1.8-.3 2.4.7.3 1.2.9 1.3 1.7-1.2.4-2.3.3-3.1-.1-1.3 2.6-4.1 4-7.6 4-4.2 0-7.1-2.3-7.1-6.2Z"
        fill="#2496ED"
      />
    </svg>
  );
}

export function GitHubActionsSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="8.8" stroke="#2088FF" strokeWidth="1.7" />
      <path d="m10 8.5 6 3.5-6 3.5V8.5Z" fill="#2088FF" />
    </svg>
  );
}

export function AwsSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M7.5 13.5c2.7 2 6.8 2.1 10.2.3"
        stroke="#FF9900"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="m16.4 12.6 2.1.6-.6 2.1"
        stroke="#FF9900"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.2 10.2 7.5 6.5l1.3 3.7M6.6 9.2h1.8M10.4 6.5l1 3.7 1-3.2 1 3.2 1-3.7M17.5 7c-.5-.4-1.5-.4-1.8.2-.3.7 1.8.8 1.8 1.8 0 .7-1 1-2 .6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function NginxSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z" fill="#009639" />
      <path
        d="M8.8 15.5V8.5l6.4 7v-7"
        stroke="#FFFFFF"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LinuxSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <rect x="3" y="4.5" width="18" height="15" rx="3" stroke="#FCC624" strokeWidth="1.65" />
      <path
        d="m7.5 9.5 3 2.5-3 2.5M12.5 14.5h4"
        stroke="#FCC624"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function VercelSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 4 21 19.5H3L12 4Z" />
    </svg>
  );
}

export function RenderSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M5 18.5V6.5h7.5a4.5 4.5 0 0 1 0 9H5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16.8" cy="17.2" r="2.2" fill="#46E3B7" />
    </svg>
  );
}

/* ============================================================================
 * AI / LLM & Project Stack
 * ========================================================================== */

export function RagSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <rect x="3.5" y="4" width="8.5" height="11" rx="2" stroke="#38BDF8" strokeWidth="1.55" />
      <path d="M6 7.5h3.5M6 10.5h3.5" stroke="#38BDF8" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="16" cy="15" r="3.5" stroke="#4ADE80" strokeWidth="1.6" />
      <path d="m18.6 17.6 2.2 2.2" stroke="#4ADE80" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function PromptSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9 12 3.5Z"
        stroke="#F59E0B"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="18" r="1.3" fill="#F59E0B" />
    </svg>
  );
}

export function AgentsSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="5.5" r="2.2" stroke="#A78BFA" strokeWidth="1.6" />
      <circle cx="6.2" cy="17" r="2.2" stroke="#A78BFA" strokeWidth="1.6" />
      <circle cx="17.8" cy="17" r="2.2" stroke="#A78BFA" strokeWidth="1.6" />
      <path
        d="M10.7 7.4 7.4 14.9M13.3 7.4l3.3 7.5M8.5 17h7"
        stroke="#A78BFA"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LangChainSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M9.5 14.5 6.8 17.2a2.8 2.8 0 0 1-4-4l2.7-2.7a2.8 2.8 0 0 1 4 0M14.5 9.5l2.7-2.7a2.8 2.8 0 0 1 4 4l-2.7 2.7a2.8 2.8 0 0 1-4 0M9.2 14.8l5.6-5.6"
        stroke="#10B981"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LangGraphSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <rect x="4" y="4.5" width="5.5" height="5.5" rx="1.4" stroke="#38BDF8" strokeWidth="1.6" />
      <rect x="14.5" y="4.5" width="5.5" height="5.5" rx="1.4" stroke="#38BDF8" strokeWidth="1.6" />
      <rect x="9.2" y="14.5" width="5.5" height="5.5" rx="1.4" stroke="#4ADE80" strokeWidth="1.6" />
      <path
        d="M9.5 7.2h5M6.8 10v3.5l2.4 2.5M17.2 10v3.5l-2.4 2.5"
        stroke="#38BDF8"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LangSmithSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4 17 9 11.5l4 3.5 7-8"
        stroke="#818CF8"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="7" r="1.8" fill="#818CF8" />
    </svg>
  );
}

export function VectorSearchSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path d="M12 3.5 19.5 7.8v8.4L12 20.5l-7.5-4.3V7.8L12 3.5Z" stroke="#2DD4BF" strokeWidth="1.55" />
      <circle cx="12" cy="12" r="1.8" fill="#2DD4BF" />
      <path d="M12 12V3.8M12 12l7.2 4.1M12 12l-7.2 4.1" stroke="#2DD4BF" strokeWidth="1.35" opacity="0.7" />
    </svg>
  );
}

export function McpSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M6.5 17.5V9.2a2.7 2.7 0 0 1 5.4 0v5.6a2.7 2.7 0 0 0 5.4 0V6.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="6.5" cy="17.5" r="1.6" fill="#22C55E" />
      <circle cx="17.3" cy="6.5" r="1.6" fill="#38BDF8" />
    </svg>
  );
}

export function GroqSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#F55036" />
      <path
        d="M14.8 9.2a4.2 4.2 0 1 0 1.1 3.8h-3.4"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SanitySvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#F03E2F" />
      <path
        d="M14.7 8.8c-.6-.6-1.5-.9-2.5-.9-1.6 0-2.7.8-2.7 2 0 2.5 5.4 1.6 5.4 4.3 0 1.4-1.2 2.3-3 2.3-1.2 0-2.3-.4-3-1.1"
        stroke="#FFFFFF"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WebContainerSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <rect x="3.2" y="4.5" width="17.6" height="15" rx="2.8" stroke="#38BDF8" strokeWidth="1.6" />
      <path d="M3.2 8.8h17.6" stroke="#38BDF8" strokeWidth="1.4" />
      <path d="m8.2 12.2 2.4 2-2.4 2M12.5 16.2h3.5" stroke="#4ADE80" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MonacoSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" className={className}>
      <path d="m17.5 4.2 3.3 1.6v12.4l-3.3 1.6L7.3 12l10.2-7.8Z" fill="#007ACC" />
      <path d="m7.3 12-3.5 3.1-1.3-.9 3-2.2-3-2.2 1.3-.9L7.3 12Z" fill="#38BDF8" />
    </svg>
  );
}

/* ============================================================================
 * Switch Helper
 * ========================================================================== */

export function SkillSvgIcon({
  id,
  className,
}: {
  id: SkillIconId;
  className?: string;
}) {
  switch (id) {
    case 'javascript':
      return <JavaScriptSvg className={className} />;
    case 'typescript':
      return <TypeScriptSvg className={className} />;
    case 'python':
      return <PythonSvg className={className} />;
    case 'java':
      return <JavaSvg className={className} />;
    case 'sql':
      return <SqlSvg className={className} />;
    case 'react':
      return <ReactSvg className={className} />;
    case 'nextjs':
      return <NextJsSvg className={className} />;
    case 'reactnative':
      return <ReactNativeSvg className={className} />;
    case 'expo':
      return <ExpoSvg className={className} />;
    case 'tailwind':
      return <TailwindSvg className={className} />;
    case 'html5':
      return <Html5Svg className={className} />;
    case 'css3':
      return <Css3Svg className={className} />;
    case 'nodejs':
      return <NodeJsSvg className={className} />;
    case 'express':
      return <ExpressSvg className={className} />;
    case 'fastapi':
      return <FastApiSvg className={className} />;
    case 'restapi':
      return <RestApiSvg className={className} />;
    case 'websockets':
      return <WebSocketsSvg className={className} />;
    case 'jwt':
      return <JwtSvg className={className} />;
    case 'oauth':
      return <OAuthSvg className={className} />;
    case 'asgi':
      return <AsgiSvg className={className} />;
    case 'postgresql':
      return <PostgreSqlSvg className={className} />;
    case 'mongodb':
      return <MongoDbSvg className={className} />;
    case 'mysql':
      return <MySqlSvg className={className} />;
    case 'redis':
      return <RedisSvg className={className} />;
    case 'prisma':
      return <PrismaSvg className={className} />;
    case 'docker':
      return <DockerSvg className={className} />;
    case 'githubactions':
      return <GitHubActionsSvg className={className} />;
    case 'aws':
      return <AwsSvg className={className} />;
    case 'nginx':
      return <NginxSvg className={className} />;
    case 'linux':
      return <LinuxSvg className={className} />;
    case 'vercel':
      return <VercelSvg className={className} />;
    case 'render':
      return <RenderSvg className={className} />;
    case 'rag':
      return <RagSvg className={className} />;
    case 'prompt':
      return <PromptSvg className={className} />;
    case 'agents':
      return <AgentsSvg className={className} />;
    case 'langchain':
      return <LangChainSvg className={className} />;
    case 'langgraph':
      return <LangGraphSvg className={className} />;
    case 'langsmith':
      return <LangSmithSvg className={className} />;
    case 'vector':
      return <VectorSearchSvg className={className} />;
    case 'mcp':
      return <McpSvg className={className} />;
    case 'groq':
      return <GroqSvg className={className} />;
    case 'sanity':
      return <SanitySvg className={className} />;
    case 'webcontainer':
      return <WebContainerSvg className={className} />;
    case 'monaco':
      return <MonacoSvg className={className} />;
  }
}
