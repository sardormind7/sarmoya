import { useId, type SVGProps } from "react";

type LogoMarkProps = SVGProps<SVGSVGElement>;

export function LogoMark({ className, ...props }: LogoMarkProps) {
  const gradientId = `sarmoya-gradient-${useId().replace(/:/g, "")}`;

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 40 40"
      {...props}
    >
      <defs>
        <linearGradient id={gradientId} x1="5" x2="35" y1="4" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--brand-emerald-start)" />
          <stop offset="1" stopColor="var(--brand-emerald-end)" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="13" fill={`url(#${gradientId})`} />
      <path
        d="M26.6 12.8c-1.5-1.2-3.5-1.9-5.9-1.9-4.2 0-7 2.1-7 5.1 0 5.5 12.6 3.1 12.6 8.8 0 3.2-2.9 5.3-7.3 5.3-2.7 0-5.1-.9-6.9-2.5"
        stroke="var(--logo-foreground)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3.2"
      />
      <path
        d="m22.7 12.8 4.1-.5-.8-4"
        stroke="var(--logo-foreground)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark className="size-9 shrink-0" />
      <span className="text-[17px] font-semibold tracking-tight text-foreground">Sarmoya</span>
    </span>
  );
}
