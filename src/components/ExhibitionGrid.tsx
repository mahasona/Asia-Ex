import { ArrowRight } from 'lucide-react';
import type { Exhibition } from '../types/kiosk';
import { ExhibitionLogo } from './ExhibitionLogo';

interface ExhibitionGridProps {
  exhibitions: Exhibition[];
  onSelectExhibition: (exhibitionId: string) => void;
}

export function ExhibitionGrid({ exhibitions, onSelectExhibition }: ExhibitionGridProps) {
  return (
    <section
      aria-label="Flagship Exhibitions"
      className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pt-6 pb-8 sm:px-6 sm:pt-8 sm:pb-10 lg:px-8 lg:pt-10 lg:pb-14"
    >
      {/* Subtle section header with luminous hairline rule */}
      <div className="mb-4 flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 sm:mb-6">
        <h2
          style={{ fontFamily: 'var(--font-display)' }}
          className="text-lg font-semibold tracking-[0.02em] text-[#F8FAFF] sm:text-xl lg:text-2xl"
        >
          Flagship Exhibitions
        </h2>
        <div className="hidden h-px flex-1 bg-gradient-to-r from-[#8BA8FF]/35 via-[#F4C05A]/25 to-transparent sm:block" />
        <span className="shrink-0 whitespace-nowrap text-xs font-medium text-[#B5C4E0] sm:text-sm">
          Tap any exhibition to explore
        </span>
      </div>

      {/* Responsive Exhibition Grid: 1 col mobile, 2 cols tablet & portrait kiosk, 3 cols landscape desktop */}
      <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6 [@media(orientation:portrait)_and_(min-width:640px)]:grid-cols-2">
        {exhibitions.map((exhibition) => {
          const isLightCard = exhibition.cardTheme === 'light';

          return (
            <article
              key={exhibition.id}
              onClick={() => onSelectExhibition(exhibition.id)}
              style={
                isLightCard
                  ? {
                      borderColor: exhibition.accent.accentColor,
                      boxShadow: `0 16px 34px rgba(2, 5, 16, 0.75), 0 0 14px ${exhibition.accent.accentColor}80, 0 0 3px ${exhibition.accent.accentColor}`,
                    }
                  : {
                      backgroundImage: `${exhibition.accent.glow}, linear-gradient(160deg, rgba(19, 31, 74, 0.88) 0%, rgba(11, 18, 46, 0.92) 100%)`,
                      borderColor: exhibition.accent.accentColor,
                      boxShadow: `0 16px 34px rgba(2, 5, 16, 0.75), 0 0 14px ${exhibition.accent.accentColor}80, 0 0 3px ${exhibition.accent.accentColor}`,
                    }
              }
              className={`group relative flex cursor-pointer flex-col items-center justify-between overflow-hidden rounded-2xl border-[1.5px] px-5 py-6 text-center transition-[border-color,transform,box-shadow] duration-150 hover:scale-[1.01] active:scale-[0.985] sm:px-6 sm:py-7 ${
                isLightCard
                  ? `${exhibition.cardBgClass ?? 'bg-white'}`
                  : 'backdrop-blur-sm'
              }`}
            >
              {/* Optional slow diagonal luminous shine sweep */}
              {exhibition.cardShine && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
                >
                  <div
                    className="card-slow-shine absolute -inset-y-6 left-0 w-1/2"
                    style={{
                      background:
                        'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.65) 38%, rgba(244,192,90,0.28) 50%, rgba(255,255,255,0.65) 62%, rgba(255,255,255,0) 100%)',
                    }}
                  />
                </div>
              )}

              {/* Top luminous accent sheen (dark cards only) */}
              {!isLightCard && (
                <div
                  aria-hidden="true"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${exhibition.accent.accentColor}, transparent)`,
                  }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-60 transition-opacity duration-150 group-hover:opacity-100"
                />
              )}

              {/* Exhibition Logo (custom uploaded asset or vector emblem) */}
              <div className="flex h-24 w-full flex-1 items-center justify-center px-2 sm:h-28 lg:h-32">
                {exhibition.logoImage ? (
                  <img
                    src={exhibition.logoImage}
                    alt={`${exhibition.name} logo`}
                    referrerPolicy="no-referrer"
                    className="max-h-20 max-w-[90%] object-contain transition-transform duration-150 group-hover:scale-[1.03] sm:max-h-24 lg:max-h-28"
                  />
                ) : (
                  <ExhibitionLogo
                    variant={exhibition.logoVariant}
                    accentColor={exhibition.accent.accentColor}
                    className="h-16 w-16 drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)] transition-transform duration-150 group-hover:scale-[1.05] sm:h-20 sm:w-20"
                  />
                )}
              </div>

              {/* Exhibition Title & Optional Metadata */}
              <div className="my-3 w-full shrink-0 sm:my-4">
                <h3
                  style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
                  className={`text-lg font-semibold leading-snug sm:text-xl lg:text-[22px] ${
                    isLightCard ? 'text-black' : 'text-[#F8FAFF]'
                  }`}
                >
                  {exhibition.name}
                </h3>

                {!exhibition.hideCardMeta && (
                  <p className="mt-1.5 text-xs font-normal text-[#B5C4E0] tabular-nums sm:text-sm">
                    <span>{exhibition.dates}</span>
                    <span aria-hidden="true" className="mx-1.5 text-[#F4C05A]/70">
                      ·
                    </span>
                    <span>{exhibition.venue}</span>
                  </p>
                )}
              </div>

              {/* Prominent Touch-Ready "Explore More" CTA */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectExhibition(exhibition.id);
                }}
                className={`mt-1 inline-flex min-h-[44px] w-full max-w-[230px] shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold tracking-[0.02em] transition-[background-color,border-color,filter,transform] duration-150 active:scale-[0.97] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-[15px] ${
                  exhibition.buttonVariant === 'outline'
                    ? 'border-[1.5px] border-black bg-transparent text-black hover:bg-black/5 focus-visible:outline-black'
                    : 'bg-gradient-to-r from-[#F4C05A] to-[#E09B2D] text-[#070B1E] shadow-[0_6px_20px_rgba(229,164,53,0.28)] hover:brightness-110 focus-visible:outline-[#FBE09E]'
                }`}
              >
                <span>Explore More</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
