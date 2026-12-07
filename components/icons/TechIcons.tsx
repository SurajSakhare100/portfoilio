import type { ToolIconId } from '@/data/profile';

interface IconProps {
  className?: string;
}

export function FigmaSvg({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M8.5 3H12v6H8.5a3 3 0 1 1 0-6Z" fill="#F24E1E" />
      <path d="M12 3h3.5a3 3 0 1 1 0 6H12V3Z" fill="#FF7262" />
      <path d="M8.5 9H12v6H8.5a3 3 0 1 1 0-6Z" fill="#A259FF" />
      <path d="M8.5 15H12v3a3 3 0 1 1-3.5-3Z" fill="#0ACF83" />
      <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
    </svg>
  );
}

export function FramerSvg({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M5.5 3.5h13v6h-6.5l-6.5-6Z" fill="#67DBFF" />
      <path d="M5.5 9.5h6.5l6.5 6h-13v-6Z" fill="#0099FF" />
      <path d="M5.5 15.5h6.5v5.5l-6.5-5.5Z" fill="#0055FF" />
    </svg>
  );
}

export function WebflowSvg({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="3.5" width="19" height="17" rx="4" fill="#146EF5" />
      <path
        d="M6.2 8.5 8.5 15l2.3-4.6L12.8 15l3.8-6.5h-2.1l-1.9 3.8-1.6-3.8H9.4l-1.6 3.7-1.1-3.7H6.2Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function MiroSvg({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#FFD02F" />
      <path
        d="M6.8 17.5 8.6 7h2.1L9.2 17.5H6.8Zm4.2 0 1.8-10.5h2l-1.6 10.5H11Zm4.1 0 1.6-10.5h1.9l-1.5 10.5h-2Z"
        fill="#050038"
      />
    </svg>
  );
}

export function NotionSvg({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 4.5 16.5 3.5l3 2V19l-12 1-3-2V4.5Z"
        fill="#FFFFFF"
        stroke="#262626"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 16.5v-7l4.8 7v-7"
        stroke="#171717"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CanvaSvg({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9.5" fill="#00C4CC" />
      <path
        d="M15 9.2c-.7-.8-1.7-1.2-2.8-1.2-2.4 0-4.2 1.8-4.2 4.1 0 2.3 1.7 3.9 4 3.9 1.2 0 2.3-.5 3.1-1.3"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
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

export function BehanceSvg({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="3" width="20" height="18" rx="4.5" fill="#1769FF" />
      <path
        d="M5.5 8.5h3.2a1.75 1.75 0 0 1 0 3.5H5.5V8.5Zm0 3.5h3.5a1.9 1.9 0 0 1 0 3.8H5.5V12Z"
        stroke="#FFFFFF"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M14.2 9.5h3.6M13.5 13.75a2.6 2.6 0 1 1 5.2 0h-5.2Zm0 0c0 1.45 1.15 2.4 2.6 2.4.95 0 1.75-.35 2.25-.95"
        stroke="#FFFFFF"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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

export function ToolSvgIcon({
  id,
  className,
}: {
  id: ToolIconId;
  className?: string;
}) {
  switch (id) {
    case 'figma':
      return <FigmaSvg className={className} />;
    case 'framer':
      return <FramerSvg className={className} />;
    case 'webflow':
      return <WebflowSvg className={className} />;
    case 'miro':
      return <MiroSvg className={className} />;
    case 'notion':
      return <NotionSvg className={className} />;
    case 'canva':
      return <CanvaSvg className={className} />;
  }
}
