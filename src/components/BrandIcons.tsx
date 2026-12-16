import { useId, type SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { className?: string };

export function WhatsAppIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.09-1.33a10 10 0 0 0 4.95 1.31h.01c5.53 0 10.02-4.49 10.02-10.02C22.07 6.49 17.57 2 12.04 2Zm5.83 14.17c-.24.69-1.43 1.31-1.97 1.39-.51.07-1.15.1-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.65-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.12.07.72-.17 1.41Z" />
    </svg>
  );
}

export function FigmaLogo({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <path d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 1 1 0-6.5Z" fill="#F24E1E" />
      <path d="M12 2h3.5a3.25 3.25 0 1 1 0 6.5H12V2Z" fill="#FF7262" />
      <path d="M12 11.75a3.25 3.25 0 1 1 6.5 0 3.25 3.25 0 0 1-6.5 0Z" fill="#1ABCFE" />
      <path d="M5.25 18.25A3.25 3.25 0 0 1 8.5 15H12v3.25a3.25 3.25 0 1 1-6.75 0Z" fill="#0ACF83" />
      <path d="M5.25 11.75A3.25 3.25 0 0 1 8.5 8.5H12V15H8.5a3.25 3.25 0 0 1-3.25-3.25Z" fill="#A259FF" />
    </svg>
  );
}

export function PhotoshopLogo({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#001E36" stroke="#31A8FF" strokeWidth="1.2" />
      <text
        x="12"
        y="15.2"
        textAnchor="middle"
        fill="#31A8FF"
        fontSize="10"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Ps
      </text>
    </svg>
  );
}

export function IllustratorLogo({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#330000" stroke="#FF9A00" strokeWidth="1.2" />
      <text
        x="12"
        y="15.2"
        textAnchor="middle"
        fill="#FF9A00"
        fontSize="10"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Ai
      </text>
    </svg>
  );
}

export function AdobeXdLogo({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#470137" stroke="#FF61F6" strokeWidth="1.2" />
      <text
        x="12"
        y="15.2"
        textAnchor="middle"
        fill="#FF61F6"
        fontSize="9.8"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Xd
      </text>
    </svg>
  );
}

export function CanvaLogo({ className = "h-5 w-5", ...props }: IconProps) {
  const gradId = useId();
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00C4CC" />
          <stop offset="100%" stopColor="#7D2AE8" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill={`url(#${gradId})`} />
      <path
        d="M15.4 14.3c-.7.9-1.7 1.4-2.9 1.4-2.1 0-3.5-1.5-3.5-3.7 0-2.3 1.5-4.1 3.7-4.1 1.1 0 2 .5 2.4 1.3l-1.3.8c-.2-.4-.6-.7-1.1-.7-1.2 0-2 1.1-2 2.7 0 1.4.8 2.3 1.9 2.3.7 0 1.3-.3 1.7-.9l1.1.9Z"
        fill="#fff"
      />
    </svg>
  );
}

export function Html5Logo({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...props}>
      <path d="M4 3h16l-1.45 16.2L12 21l-6.55-1.8L4 3Z" fill="#E34F26" />
      <path d="M12 4.35v15.25l5.3-1.47L18.5 4.35H12Z" fill="#EF652A" />
      <path
        d="M7.5 7.5h9l-.2 2.1H9.7l.2 2.1h6.2l-.55 5.45L12 18.2l-3.55-1.05-.25-2.6h2.1l.12 1.3 1.58.45 1.58-.45.22-2.05H8l-.5-6.3Z"
        fill="#fff"
      />
    </svg>
  );
}

export function Css3Logo({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...props}>
      <path d="M4 3h16l-1.45 16.2L12 21l-6.55-1.8L4 3Z" fill="#1572B6" />
      <path d="M12 4.35v15.25l5.3-1.47L18.5 4.35H12Z" fill="#33A9DC" />
      <path
        d="M7.6 7.5h8.8l-.2 2.1H12l3.95 1.65-.4 5.9L12 18.2l-3.55-1.05-.22-2.4h2.1l.1 1.15 1.57.45 1.55-.45.2-2.25H8.05l-.18-2.05h5.7l.15-1.95H7.8L7.6 7.5Z"
        fill="#fff"
      />
    </svg>
  );
}

export function ChatGptLogo({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
      <path d="M20.38 9.95a4.97 4.97 0 0 0-.43-4.09 5.04 5.04 0 0 0-5.43-2.42A5 5 0 0 0 10.75 2a5.04 5.04 0 0 0-4.81 3.5A5 5 0 0 0 2.6 7.92a5.05 5.05 0 0 0 .62 5.92 4.97 4.97 0 0 0 .43 4.09 5.04 5.04 0 0 0 5.43 2.42A5 5 0 0 0 12.85 22a5.04 5.04 0 0 0 4.81-3.5 5 5 0 0 0 3.34-2.42 5.05 5.05 0 0 0-.62-6.13Zm-7.53 10.72a3.73 3.73 0 0 1-2.4-.87l.12-.07 3.98-2.3a.65.65 0 0 0 .33-.56v-5.61l1.68.97a.06.06 0 0 1 .03.05v4.65a3.75 3.75 0 0 1-3.74 3.74Zm-8.04-3.44a3.72 3.72 0 0 1-.45-2.51l.12.07 3.98 2.3a.64.64 0 0 0 .65 0l4.86-2.81v1.94a.06.06 0 0 1-.03.05L9.9 18.6a3.75 3.75 0 0 1-5.09-1.37Zm-1.05-8.7a3.73 3.73 0 0 1 1.95-1.64v4.74a.65.65 0 0 0 .32.56l4.86 2.8-1.68.98a.06.06 0 0 1-.06 0l-4.02-2.32a3.75 3.75 0 0 1-1.37-5.12Zm13.84 3.22-4.86-2.81 1.68-.97a.06.06 0 0 1 .06 0l4.02 2.32a3.75 3.75 0 0 1-.58 6.76v-4.74a.64.64 0 0 0-.32-.56Zm1.67-2.52-.12-.07-3.98-2.3a.64.64 0 0 0-.65 0L9.66 9.67V7.73a.06.06 0 0 1 .02-.05l4.03-2.33a3.75 3.75 0 0 1 5.56 3.88Zm-10.52 3.46-1.68-.97a.06.06 0 0 1-.03-.05V7.02a3.75 3.75 0 0 1 6.14-2.87l-.12.07-3.98 2.3a.65.65 0 0 0-.33.56v5.61Zm.91-1.97 2.16-1.25 2.17 1.25v2.5l-2.17 1.25-2.16-1.25v-2.5Z" />
    </svg>
  );
}

export function NotionLogo({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...props}>
      <path
        d="M4.5 4.2 15.8 3.3c1-.1 1.3.1 1.8.5l2.5 1.8c.4.3.5.5.5.9v12.8c0 .8-.3 1.2-1.2 1.3l-12.1.7c-.7 0-1.1-.1-1.5-.6L3.9 18c-.4-.5-.5-.9-.5-1.4V5.5c0-.7.3-1.2 1.1-1.3Z"
        fill="#F4F4F5"
      />
      <path
        d="M7.6 8.6h2.2l3.8 5.9V8.6h1.9v9.1h-2l-4-6.2v6.2H7.6V8.6Z"
        fill="#080710"
      />
    </svg>
  );
}

export function VsCodeLogo({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...props}>
      <path d="M17.6 2.3 8.9 10.2 4.7 7l-1.9.9v8.2l1.9.9 4.2-3.2 8.7 7.9 3.6-1.7V4l-3.6-1.7Z" fill="#007ACC" />
      <path d="m17.6 7.4-5.7 4.6 5.7 4.6V7.4Z" fill="#080710" opacity="0.28" />
    </svg>
  );
}

export function LinkedInLogo({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function BehanceLogo({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
      <path d="M9.67 11.17c.89-.44 1.39-1.2 1.39-2.25 0-2.06-1.56-2.92-3.79-2.92H2v12h5.49c2.39 0 4.13-1.08 4.13-3.43 0-1.55-.76-2.85-1.95-3.4Zm-5.11-3.1h2.29c.91 0 1.64.31 1.64 1.28 0 .93-.62 1.32-1.53 1.32H4.56V8.07Zm2.48 7.86H4.56v-3.18h2.59c1.05 0 1.84.42 1.84 1.56 0 1.18-.82 1.62-1.95 1.62ZM14.66 7.52h4.98v1.29h-4.98V7.52Zm2.55 2.38c-2.66 0-4.49 1.93-4.49 4.53 0 2.71 1.72 4.48 4.56 4.48 2.09 0 3.51-.95 4.14-2.79h-2.18c-.28.65-.97 1.04-1.88 1.04-1.27 0-2.09-.75-2.19-2.06h6.45c.14-2.99-1.45-5.2-4.41-5.2Zm-2.11 3.63c.16-1.15.92-1.86 2.05-1.86 1.19 0 1.87.73 1.98 1.86h-4.03Z" />
    </svg>
  );
}

export function InstagramLogo({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ContraMark({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
      <path d="M12 2.5 14.3 9.7 21.5 12l-7.2 2.3L12 21.5l-2.3-7.2L2.5 12l7.2-2.3L12 2.5Z" />
    </svg>
  );
}
