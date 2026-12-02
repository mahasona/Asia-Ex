import { useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import type { Exhibition } from '../types/kiosk';
import { buildYouTubeLoopEmbedUrl, extractYouTubeVideoId } from '../utils/youtube';
import { ExhibitionLogo } from './ExhibitionLogo';

interface ExhibitionDetailViewProps {
  exhibition: Exhibition;
  currentIndex: number;
  totalCount: number;
  onBack: () => void;
  onNavigateRelative: (direction: -1 | 1) => void;
}

export function ExhibitionDetailView({
  exhibition,
  currentIndex,
  totalCount,
  onBack,
  onNavigateRelative,
}: ExhibitionDetailViewProps) {
  const [heroError, setHeroError] = useState(false);
  const heroVideoId = exhibition.heroVideoUrl
    ? extractYouTubeVideoId(exhibition.heroVideoUrl)
    : null;
  const heroEmbedUrl = heroVideoId ? buildYouTubeLoopEmbedUrl(heroVideoId, true) : null;

  return (
    <div
      style={{ backgroundImage: exhibition.accent.glow }}
      className="flex flex-1 flex-col"
    >
      {/* Responsive exhibition dossier content */}
      <div className="mx-auto w-full max-w-5xl flex-1 px-4 pt-5 pb-8 sm:px-6 sm:pt-7 sm:pb-12 lg:px-8 lg:pt-9">
        {/* Exhibition Title Header (above media player, logo removed) */}
        <div className="mb-4 sm:mb-5">
          <p
            style={{ color: exhibition.accent.accentColor }}
            className="text-xs font-medium tracking-[0.06em] sm:text-sm"
          >
            <span>{exhibition.category}</span>
            <span aria-hidden="true" className="mx-1.5 opacity-60">
              ·
            </span>
            <span>{exhibition.edition}</span>
          </p>
          <h2
            style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
            className="mt-1 text-2xl font-semibold leading-[1.15] text-[#F8FAFF] sm:text-3xl lg:text-4xl"
          >
            {exhibition.name}
          </h2>
        </div>

        {/* Hero Media Player / Banner */}
        <div
          style={{ borderColor: exhibition.accent.borderTint }}
          className="relative mx-auto aspect-video w-full max-w-[min(100%,calc(58dvh*16/9))] overflow-hidden rounded-2xl border bg-[#0A122E] shadow-[0_18px_48px_rgba(4,6,18,0.6)]"
        >
          {heroEmbedUrl ? (
            <div className="relative h-full w-full overflow-hidden select-none">
              <iframe
                key={heroVideoId}
                src={heroEmbedUrl}
                title={`${exhibition.name} promotional video`}
                tabIndex={-1}
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[calc(100%+168px)] w-[calc(100%+299px)] max-w-none -translate-x-1/2 -translate-y-1/2 border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
              />
              {/* Transparent interaction shield prevents waking native YouTube hover overlays */}
              <div aria-hidden="true" className="absolute inset-0 z-10" />
            </div>
          ) : !heroError ? (
            <img
              key={exhibition.heroImage}
              src={exhibition.heroImage}
              alt={`${exhibition.name} showcase pavilion at ${exhibition.venue}`}
              referrerPolicy="no-referrer"
              onError={() => setHeroError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#162354] via-[#0B1434] to-[#060A1C]">
              <ExhibitionLogo
                variant={exhibition.logoVariant}
                accentColor={exhibition.accent.accentColor}
                className="h-24 w-24 opacity-45"
              />
            </div>
          )}
        </div>

        {/* Unboxed Operational Metadata Definition Grid (Dates, Venue, Hours) */}
        <dl className="mt-6 grid grid-cols-1 divide-y divide-[#8BA8FF]/20 border-y border-[#8BA8FF]/20 py-4 sm:mt-7 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:py-5">
          <div className="pb-3.5 sm:pr-5 sm:pb-0">
            <dt
              style={{ color: exhibition.accent.accentColor }}
              className="text-xs font-medium tracking-[0.08em] uppercase"
            >
              Dates
            </dt>
            <dd className="mt-1 text-base font-semibold text-[#F8FAFF] tabular-nums sm:text-lg">
              {exhibition.dates}
            </dd>
          </div>

          <div className="py-3.5 sm:px-5 sm:py-0">
            <dt
              style={{ color: exhibition.accent.accentColor }}
              className="text-xs font-medium tracking-[0.08em] uppercase"
            >
              Venue
            </dt>
            <dd className="mt-1 text-base font-semibold text-[#F8FAFF] sm:text-lg">
              {exhibition.venue}
            </dd>
            <dd className="mt-0.5 text-xs text-[#B5C4E0] sm:text-sm">
              {exhibition.hallInfo}
            </dd>
          </div>

          <div className="pt-3.5 sm:pt-0 sm:pl-5">
            <dt
              style={{ color: exhibition.accent.accentColor }}
              className="text-xs font-medium tracking-[0.08em] uppercase"
            >
              Visiting Hours
            </dt>
            <dd className="mt-1 text-base font-semibold text-[#F8FAFF] tabular-nums sm:text-lg">
              {exhibition.openingHours}
            </dd>
          </div>
        </dl>

        {/* Registration QR Code + Register Button + Event Overview */}
        <section
          aria-labelledby="overview-heading"
          className="mt-6 flex flex-col gap-6 sm:mt-8 sm:flex-row sm:items-start sm:gap-7 lg:gap-9"
        >
          {/* Left: Scan & Register QR Code + Register Button */}
          <div className="mx-auto flex w-full max-w-[250px] shrink-0 flex-col gap-3 sm:mx-0 sm:w-[205px] md:w-[230px] lg:w-[252px]">
            <aside
              aria-label={`Scan QR code to register for ${exhibition.name}`}
              style={{
                borderColor: exhibition.accent.borderTint,
                boxShadow: `0 14px 30px rgba(2, 5, 16, 0.62), 0 0 12px ${exhibition.accent.accentColor}26`,
              }}
              className="w-full rounded-2xl border bg-[#0B1434]/85 p-3.5 text-center sm:p-4"
            >
              <div className="mx-auto overflow-hidden rounded-xl bg-white p-1.5 shadow-sm">
                <img
                  src="/assets/aistudio/qr_791527f3.png"
                  alt={`Scan QR code to register for ${exhibition.name}`}
                  className="block aspect-square h-auto w-full object-contain"
                />
              </div>

              <p
                style={{ color: exhibition.accent.accentColor }}
                className="mt-3 text-xs font-semibold tracking-[0.05em] uppercase sm:text-sm"
              >
                Scan to Register
              </p>
              <p className="mt-1 text-xs leading-[1.35] text-[#DCE6F8]">
                Register with us for the next event
              </p>
            </aside>

            <a
              href="https://zfrmz.com/69sNQVGNI4Nlk9Oa3YVk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F4C05A] to-[#E09B2D] px-4 py-2.5 text-center text-sm font-semibold text-[#070B1E] shadow-[0_8px_22px_rgba(229,164,53,0.3)] transition-[filter,transform] duration-150 hover:brightness-110 active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBE09E] sm:text-[15px]"
            >
              <span>Register with Us</span>
              <ExternalLink aria-hidden="true" className="h-4 w-4 shrink-0" />
            </a>
          </div>

          {/* Right: Event Overview */}
          <div className="min-w-0 flex-1">
            <h3
              id="overview-heading"
              style={{ fontFamily: 'var(--font-display)' }}
              className="text-xl font-semibold text-[#F8FAFF] sm:text-2xl"
            >
              Event Overview
            </h3>
            <div className="mt-3 space-y-3.5 text-sm leading-[1.7] text-[#DCE6F8] sm:text-base lg:text-[17px]">
              {exhibition.overview.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Bottom Sticky Touch Navigation Bar */}
      <nav
        aria-label="Exhibition navigation"
        className="sticky bottom-0 z-20 shrink-0 border-t border-[#8BA8FF]/20 bg-[#080F28]/90 backdrop-blur-md"
      >
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4 lg:px-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F4C05A] to-[#E09B2D] px-3.5 py-2 text-xs font-semibold text-[#070B1E] shadow-[0_6px_20px_rgba(229,164,53,0.28)] transition-[filter,transform] duration-150 hover:brightness-110 active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBE09E] sm:px-5 sm:text-sm lg:text-base"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
            <span className="hidden min-[420px]:inline">Back to All Exhibitions</span>
            <span className="min-[420px]:hidden">All Exhibitions</span>
          </button>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="hidden text-sm font-medium text-[#B5C4E0] tabular-nums whitespace-nowrap sm:inline">
              {currentIndex + 1} / {totalCount}
            </span>

            <button
              type="button"
              onClick={() => onNavigateRelative(-1)}
              aria-label="Previous exhibition"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1 rounded-xl border border-[#8BA8FF]/30 bg-[#121D47]/85 px-3 py-2 text-xs font-medium text-[#F8FAFF] transition-colors duration-150 hover:border-[#F4C05A]/70 hover:bg-[#19285E] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#F4C05A] sm:px-4 sm:text-sm"
            >
              <ChevronLeft className="h-4 w-4 text-[#F4C05A] sm:h-5 sm:w-5" />
              <span>Prev</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateRelative(1)}
              aria-label="Next exhibition"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1 rounded-xl border border-[#8BA8FF]/30 bg-[#121D47]/85 px-3 py-2 text-xs font-medium text-[#F8FAFF] transition-colors duration-150 hover:border-[#F4C05A]/70 hover:bg-[#19285E] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#F4C05A] sm:px-4 sm:text-sm"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4 text-[#F4C05A] sm:h-5 sm:w-5" />
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
