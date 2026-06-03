export function GmcLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="gmc-bg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1a6ffa" />
          <stop offset="1" stopColor="#06b6d4" />
        </linearGradient>
        <linearGradient id="gmc-bars" x1="0" y1="32" x2="0" y2="10" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="gmc-arrow" x1="0" y1="0" x2="48" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" stopOpacity="0.8" />
          <stop offset="1" stopColor="#00f0ff" />
        </linearGradient>
      </defs>

      {/* Rounded square background */}
      <rect width="48" height="48" rx="12" fill="url(#gmc-bg)" />

      {/* Ascending bars — wealth growth chart */}
      {/* Bar 1 (short) */}
      <rect x="8" y="26" width="7" height="10" rx="2" fill="url(#gmc-bars)" opacity="0.75" />
      {/* Bar 2 (medium) */}
      <rect x="20" y="20" width="7" height="16" rx="2" fill="url(#gmc-bars)" opacity="0.88" />
      {/* Bar 3 (tall) */}
      <rect x="32" y="13" width="7" height="23" rx="2" fill="url(#gmc-bars)" />

      {/* Rising trend arrow line over bars */}
      <polyline
        points="11.5,24 23.5,18 35.5,11"
        stroke="url(#gmc-arrow)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Arrow head */}
      <polyline
        points="30,9 35.5,11 33.5,16.5"
        stroke="url(#gmc-arrow)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function GmcLogoFull({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <GmcLogo className="w-9 h-9 flex-shrink-0" />
      <div className="flex flex-col leading-none">
        <span className="font-display font-black text-[15px] tracking-[0.12em] text-foreground uppercase">
          GMC HUB
        </span>
        <span className="text-[9px] tracking-[0.18em] text-primary font-semibold uppercase mt-0.5">
          Investments
        </span>
      </div>
    </div>
  );
}
