export default function BrandLogo({ variant = 'dark', compact = false }) {
  const isLight = variant === 'light';
  const primaryColor = isLight ? '#FBF9F6' : '#6B1D2F';
  const accentColor = isLight ? '#F5DADF' : '#9E2A4B';
  const titleColor = isLight ? 'text-[#FBF9F6]' : 'text-[#161213]';
  const subColor = isLight ? 'text-[#F5DADF]' : 'text-[#6B1D2F]';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Arihant Hosiery Emblem */}
      <svg
        viewBox="0 0 48 56"
        className={compact ? 'h-9 w-8 shrink-0' : 'h-11 w-9 shrink-0'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer graceful petal curve */}
        <path
          d="M20 4C11 10 6 20 8 31C10 41 18 49 26 52C20 46 16 37 16 27C16 18 19 10 24 4H20Z"
          fill={primaryColor}
        />
        {/* Inner feminine silhouette curve */}
        <path
          d="M27.5 11C29.8 11 31.5 9.3 31.5 7.2C31.5 5.1 29.8 3.5 27.5 3.5C25.3 3.5 23.6 5.1 23.6 7.2C23.6 9.3 25.3 11 27.5 11Z"
          fill={accentColor}
        />
        <path
          d="M27.5 13C23.5 16 22 21 25 26C28 31 27 38 22 44C28.5 39 32.5 32.5 31.5 26C30.8 21.5 33 17 36 14.5C33.5 13.5 30.5 12.8 27.5 13Z"
          fill={accentColor}
        />
        {/* Delicate swirl accent */}
        <path
          d="M35 20C39 25 40 33 35 41C32.5 45 29 48.5 25 51"
          stroke={primaryColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[0.06em] ${
            compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-[27px]'
          } ${titleColor}`}
        >
          Arihant Hosiery
        </span>
        <span
          className={`text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.24em] mt-1 ${subColor}`}
        >
          Women&apos;s Hosiery &amp; Intimates
        </span>
      </div>
    </div>
  );
}
