import { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  MapPin,
} from 'lucide-react';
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
      {/* Main responsive exhibition container */}
      <div className="mx-auto w-full max-w-6xl flex-1 px-4 pt-4 pb-8 sm:px-6 sm:pt-6 sm:pb-12 lg:px-8 lg:pt-8">
        {/* Desktop & Tablet Top Breadcrumb Bar */}
        <div className="mb-4 flex items-center justify-between gap-3 sm:mb-5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2 py-1.5 -ml-2 text-xs font-medium text-[#DCE6F8] transition-colors duration-150 hover:bg-white/5 hover:text-[#F4C05A] focus-visible:outline-2 focus-visible:outline-[#F4C05A] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 text-[#F4C05A]" />
            <span>Back to All Exhibitions</span>
          </button>

          <span className="text-xs font-medium text-[#B5C4E0] tabular-nums sm:text-sm">
            {currentIndex + 1} / {totalCount}
          </span>
        </div>

        {/* Exhibition Title Header (above media player, logo removed) */}
        <div className="mb-5 sm:mb-6 lg:mb-7">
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
            className="mt-1 text-2xl font-semibold leading-[1.15] text-[#F8FAFF] sm:text-3xl lg:text-[40px]"
          >
            {exhibition.name}
          </h2>
        </div>

        {/* Desktop 2-Column Split (Video + Event Info & Registration) / Mobile Vertical Stack */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Hero Chromeless Video Player */}
          <div className="lg:col-span-7">
            <div
              style={{ borderColor: exhibition.accent.borderTint }}
              className="relative aspect-video w-full overflow-hidden rounded-2xl border bg-[#0A122E] shadow-[0_18px_48px_rgba(4,6,18,0.6)]"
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
          </div>

          {/* Event Schedule, Venue & Registration Card */}
          <div
            style={{ borderColor: exhibition.accent.borderTint }}
            className="flex flex-col justify-between rounded-2xl border bg-[#0B1434]/80 p-5 shadow-[0_14px_36px_rgba(4,6,18,0.5)] backdrop-blur-md sm:p-6 lg:col-span-5"
          >
            <dl className="divide-y divide-[#8BA8FF]/15">
              <div className="flex items-start gap-3.5 pb-4">
                <Calendar
                  aria-hidden="true"
                  style={{ color: exhibition.accent.accentColor }}
                  className="mt-0.5 h-5 w-5 shrink-0"
                />
                <div className="min-w-0">
                  <dt
                    style={{ color: exhibition.accent.accentColor }}
                    className="text-[11px] font-semibold tracking-[0.08em] uppercase"
                  >
                    Dates
                  </dt>
                  <dd className="mt-0.5 text-base font-semibold text-[#F8FAFF] tabular-nums sm:text-[17px]">
                    {exhibition.dates}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <MapPin
                  aria-hidden="true"
                  style={{ color: exhibition.accent.accentColor }}
                  className="mt-0.5 h-5 w-5 shrink-0"
                />
                <div className="min-w-0">
                  <dt
                    style={{ color: exhibition.accent.accentColor }}
                    className="text-[11px] font-semibold tracking-[0.08em] uppercase"
                  >
                    Venue
                  </dt>
                  <dd className="mt-0.5 text-base font-semibold text-[#F8FAFF] sm:text-[17px]">
                    {exhibition.venue}
                  </dd>
                  <dd className="mt-0.5 text-xs text-[#B5C4E0] sm:text-sm">
                    {exhibition.hallInfo}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4">
                <Clock
                  aria-hidden="true"
                  style={{ color: exhibition.accent.accentColor }}
                  className="mt-0.5 h-5 w-5 shrink-0"
                />
                <div className="min-w-0">
                  <dt
                    style={{ color: exhibition.accent.accentColor }}
                    className="text-[11px] font-semibold tracking-[0.08em] uppercase"
                  >
                    Visiting Hours
                  </dt>
                  <dd className="mt-0.5 text-base font-semibold text-[#F8FAFF] tabular-nums sm:text-[17px]">
                    {exhibition.openingHours}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-6 border-t border-[#8BA8FF]/15 pt-5">
              <a
                href="https://zfrmz.com/69sNQVGNI4Nlk9Oa3YVk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F4C05A] to-[#E09B2D] px-5 py-3 text-center text-sm font-semibold text-[#070B1E] shadow-[0_8px_22px_rgba(229,164,53,0.3)] transition-[filter,transform] duration-150 hover:brightness-110 active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBE09E] sm:text-[15px]"
              >
                <span>Register with Us</span>
                <ExternalLink aria-hidden="true" className="h-4 w-4 shrink-0" />
              </a>
              <p className="mt-2.5 text-center text-xs text-[#B5C4E0]">
                Register online for the upcoming edition
              </p>
            </div>
          </div>
        </div>

        {/* Event Overview */}
        <section
          aria-labelledby="overview-heading"
          className="mt-7 border-t border-[#8BA8FF]/20 pt-6 sm:mt-9 sm:pt-8"
        >
          <h3
            id="overview-heading"
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-xl font-semibold text-[#F8FAFF] sm:text-2xl"
          >
            Event Overview
          </h3>
          <div className="mt-3.5 max-w-4xl space-y-4 text-sm leading-[1.75] text-[#DCE6F8] sm:text-base lg:text-[17px]">
            {exhibition.overview.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </section>
      </div>

      {/* Bottom Sticky Navigation Bar */}
      <nav
        aria-label="Exhibition navigation"
        className="sticky bottom-0 z-20 shrink-0 border-t border-[#8BA8FF]/20 bg-[#080F28]/90 backdrop-blur-md"
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6 sm:py-3.5 lg:px-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-[#8BA8FF]/30 bg-[#121D47]/85 px-3.5 py-2 text-xs font-medium text-[#F8FAFF] transition-colors duration-150 hover:border-[#F4C05A]/70 hover:bg-[#19285E] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#F4C05A] sm:px-5 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[#F4C05A]" />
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
