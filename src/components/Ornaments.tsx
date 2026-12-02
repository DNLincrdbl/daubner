// Szecessziós díszek – a Lechner-féle magyaros tulipán és ostorcsapás-inda.

export function Tulip({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden>
      {/* indák */}
      <path
        d="M60 118C60 96 58 84 46 74c-10-8-26-6-30 4-3 8 4 14 10 11 5-3 3-9-1-9"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M60 118c0-22 2-34 14-44 10-8 26-6 30 4 3 8-4 14-10 11-5-3-3-9 1-9"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* levelek */}
      <path d="M60 104c-10-6-22-6-30 2 10 6 22 6 30-2Z" fill="var(--orn-leaf, currentColor)" />
      <path d="M60 104c10-6 22-6 30 2-10 6-22 6-30-2Z" fill="var(--orn-leaf, currentColor)" />
      {/* tulipánfej */}
      <path
        d="M60 70c-16 0-26-12-26-30 0-8 2-16 6-22 4 10 10 14 14 14-2-10 0-20 6-28 6 8 8 18 6 28 4 0 10-4 14-14 4 6 6 14 6 22 0 18-10 30-26 30Z"
        fill="var(--orn-flower, currentColor)"
      />
      <path d="M60 66c-6-8-8-20-6-34M60 66c6-8 8-20 6-34" fill="none" stroke="var(--orn-line, var(--rozsa))" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="60" cy="88" r="4" fill="currentColor" />
    </svg>
  );
}

// Vízszintes inda-elválasztó, középen tulipánnal
export function Flourish({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 40" aria-hidden preserveAspectRatio="xMidYMid meet">
      <path
        d="M4 20h120c26 0 34-14 50-14 10 0 14 8 8 12-5 3-10-2-6-5M396 20H276c-26 0-34-14-50-14-10 0-14 8-8 12 5 3 10-2 6-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M200 36c-9 0-14-7-14-17 0-5 1-9 3-12 2 5 6 8 8 8-1-6 0-11 3-15 3 4 4 9 3 15 2 0 6-3 8-8 2 3 3 7 3 12 0 10-5 17-14 17Z"
        fill="currentColor"
      />
    </svg>
  );
}
