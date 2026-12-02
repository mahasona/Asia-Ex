import { useRef, useState } from 'react';
import type { LogoSlotConfig } from '../types/kiosk';

interface KioskHeaderProps {
  leftLogo: LogoSlotConfig;
  rightLogo: LogoSlotConfig;
  onUnlockSettings: () => void;
  onHomeClick?: () => void;
  isDetailView: boolean;
}

function CornerLogoBox({
  slot,
  side,
  onClick,
}: {
  slot: LogoSlotConfig;
  side: 'left' | 'right';
  onClick?: () => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showCustom = slot.mode === 'custom' && Boolean(slot.imageUrl) && !imgFailed;

  const content = showCustom ? (
    side === 'left' ? (
      <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-white/95 px-2 py-1">
        <img
          src={slot.imageUrl}
          alt={slot.label}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain"
        />
      </div>
    ) : (
      <div className="flex h-full w-full items-center justify-center">
        <img
          src={slot.imageUrl}
          alt={slot.label}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain drop-shadow-[0_4px_14px_rgba(244,192,90,0.28)]"
        />
      </div>
    )
  ) : (
    <div className="flex h-full w-full flex-col items-center justify-center gap-0.5 px-1.5 text-center">
      <svg
        viewBox="0 0 36 24"
        fill="none"
        className="h-4 w-auto text-[#F4C05A]/90 sm:h-5 lg:h-6"
        aria-hidden="true"
      >
        {side === 'left' ? (
          <>
            <polygon
              points="18,2 33,12 18,22 3,12"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="currentColor"
              fillOpacity="0.14"
            />
            <circle cx="18" cy="12" r="3" fill="currentColor" />
          </>
        ) : (
          <>
            <rect
              x="4"
              y="3"
              width="28"
              height="18"
              rx="3"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="currentColor"
              fillOpacity="0.12"
            />
            <path d="M11 16L16.5 9L21 14L24 10.5L27 16H11Z" fill="currentColor" fillOpacity="0.78" />
          </>
        )}
      </svg>
      <span className="max-w-full truncate text-[9px] font-medium tracking-[0.12em] text-[#F4C05A]/90 uppercase leading-tight sm:text-[11px]">
        {side === 'left' ? 'Logo Left' : 'Logo Right'}
      </span>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={slot.label}
        className={`group relative flex h-11 w-16 shrink-0 items-center justify-center rounded-xl transition-colors duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4C05A] sm:h-13 sm:w-24 md:h-14 md:w-28 lg:h-16 lg:w-36 ${
          showCustom
            ? 'border border-[#F4C05A]/45 bg-white/95 shadow-[0_4px_20px_rgba(0,0,0,0.35)] hover:border-[#F4C05A]'
            : 'border border-dashed border-[#8BA8FF]/35 bg-[#101A3E]/80 backdrop-blur-md hover:border-[#F4C05A]/70'
        }`}
      >
        {content}
      </button>
    );
  }

  return (
    <div
      aria-label={slot.label}
      className={`relative flex h-12 w-16 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-24 md:h-15 md:w-28 lg:h-17 lg:w-36 ${
        showCustom
          ? 'bg-transparent'
          : 'border border-dashed border-[#8BA8FF]/35 bg-[#101A3E]/80 backdrop-blur-md'
      }`}
    >
      {content}
    </div>
  );
}

export function KioskHeader({
  leftLogo,
  rightLogo,
  onUnlockSettings,
  onHomeClick,
  isDetailView,
}: KioskHeaderProps) {
  const tapTimestampsRef = useRef<number[]>([]);

  const handleLeftLogoTap = () => {
    const now = Date.now();
    const recent = [...tapTimestampsRef.current.filter((t) => now - t < 3000), now];
    tapTimestampsRef.current = recent;

    if (recent.length >= 5) {
      tapTimestampsRef.current = [];
      onUnlockSettings();
    }
  };

  return (
    <header className="sticky top-0 z-30 shrink-0 border-b border-[#8BA8FF]/20 bg-[#080F28]/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2.5 px-3 py-2.5 sm:gap-5 sm:px-6 sm:py-3.5 lg:gap-8 lg:px-8 lg:py-4">
        {/* Left Corner Logo (5-tap unlocks discreet kiosk settings) */}
        <CornerLogoBox
          key={`left-${leftLogo.mode}-${leftLogo.imageUrl}`}
          slot={leftLogo}
          side="left"
          onClick={handleLeftLogoTap}
        />

        {/* Center Institutional Welcome Headline */}
        <div className="min-w-0 flex-1 text-center">
          {isDetailView && onHomeClick ? (
            <button
              type="button"
              onClick={onHomeClick}
              className="w-full cursor-pointer rounded-md px-1 py-0.5 transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4C05A]"
            >
              <h1
                style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
                className="text-[13px] font-semibold leading-[1.2] tracking-[0.01em] text-[#F8FAFF] drop-shadow-[0_2px_16px_rgba(64,112,244,0.28)] min-[420px]:text-sm sm:text-lg md:text-2xl lg:text-[28px] xl:text-[32px]"
              >
                Welcome to Asia Exhibitions &amp; Conventions (Pvt) Ltd
              </h1>
            </button>
          ) : (
            <h1
              style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
              className="text-[13px] font-semibold leading-[1.2] tracking-[0.01em] text-[#F8FAFF] drop-shadow-[0_2px_16px_rgba(64,112,244,0.28)] min-[420px]:text-sm sm:text-lg md:text-2xl lg:text-[28px] xl:text-[32px]"
            >
              Welcome to Asia Exhibitions &amp; Conventions (Pvt) Ltd
            </h1>
          )}
        </div>

        {/* Right Corner Logo */}
        <CornerLogoBox
          key={`right-${rightLogo.mode}-${rightLogo.imageUrl}`}
          slot={rightLogo}
          side="right"
        />
      </div>

      {/* Subtle luminous indigo-to-amber hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px mx-auto h-px w-1/2 bg-gradient-to-r from-transparent via-[#F4C05A]/75 to-transparent"
      />
    </header>
  );
}
