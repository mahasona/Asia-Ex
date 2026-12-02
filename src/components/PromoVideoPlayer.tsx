import { Film } from 'lucide-react';
import { buildYouTubeLoopEmbedUrl, extractYouTubeVideoId } from '../utils/youtube';

interface PromoVideoPlayerProps {
  youtubeUrl: string;
  defaultMuted: boolean;
}

/**
 * Clean, borderless 16:9 promotional video stage.
 * Applies exact 16:9 pixel overscan (+168px height / +299px width, cropping 84px top & bottom)
 * plus a transparent interaction shield so YouTube's top title bar, channel icon, Share/Watch Later
 * buttons, bottom scrubber, and YouTube watermark are completely clipped out at every screen size.
 */
export function PromoVideoPlayer({ youtubeUrl, defaultMuted }: PromoVideoPlayerProps) {
  const videoId = extractYouTubeVideoId(youtubeUrl);
  const embedUrl = videoId ? buildYouTubeLoopEmbedUrl(videoId, defaultMuted) : null;

  return (
    <section
      aria-label="Promotional Video Showcase"
      className="mx-auto w-full max-w-7xl shrink-0 px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8 lg:pt-8"
    >
      <div className="relative mx-auto aspect-video w-full max-w-[min(100%,calc(58dvh*16/9))] overflow-hidden rounded-2xl border border-[#8BA8FF]/25 bg-[#050817] shadow-[0_18px_50px_rgba(4,8,24,0.65),0_0_40px_rgba(48,108,224,0.16)]">
        {embedUrl ? (
          <div className="relative h-full w-full overflow-hidden select-none">
            <iframe
              key={`${videoId}-${defaultMuted}`}
              src={embedUrl}
              title="Asia Exhibitions & Conventions Promotional Showcase"
              tabIndex={-1}
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[calc(100%+168px)] w-[calc(100%+299px)] max-w-none -translate-x-1/2 -translate-y-1/2 border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
            />
            {/* Transparent touch/hover shield prevents waking native YouTube hover overlays */}
            <div
              aria-hidden="true"
              className="absolute inset-0 z-10 rounded-2xl shadow-[inset_0_0_32px_rgba(5,8,23,0.55)]"
            />
          </div>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#14204A] via-[#0B1434] to-[#060A1C] p-6 text-center">
            <Film className="h-9 w-9 text-[#F4C05A]/75" />
            <p
              style={{ fontFamily: 'var(--font-display)' }}
              className="text-base font-semibold text-[#F8FAFF] sm:text-xl lg:text-2xl"
            >
              Promotional Video Unavailable
            </p>
            <p className="max-w-md text-xs text-[#B5C4E0] sm:text-sm">
              Update the YouTube URL in kiosk settings to resume playback.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
