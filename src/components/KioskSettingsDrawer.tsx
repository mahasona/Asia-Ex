import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { X, Upload, RotateCcw, Check, AlertCircle } from 'lucide-react';
import type { DisplayMode, KioskConfig, LogoSlotConfig } from '../types/kiosk';
import { extractYouTubeVideoId } from '../utils/youtube';
import { DEFAULT_KIOSK_CONFIG, processLogoFileToDataUrl } from '../utils/storage';

interface KioskSettingsDrawerProps {
  isOpen: boolean;
  config: KioskConfig;
  onSave: (nextConfig: KioskConfig) => void;
  onReset: () => void;
  onClose: () => void;
}

export function KioskSettingsDrawer({
  isOpen,
  config,
  onSave,
  onReset,
  onClose,
}: KioskSettingsDrawerProps) {
  const [draft, setDraft] = useState<KioskConfig>(config);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDraft(config);
      setErrorMessage(null);
      setSavedNotice(false);
    }
  }, [isOpen, config]);

  if (!isOpen) return null;

  const parsedVideoId = extractYouTubeVideoId(draft.youtubeUrl);

  const updateLogoSlot = (side: 'leftLogo' | 'rightLogo', patch: Partial<LogoSlotConfig>) => {
    setDraft((prev) => ({
      ...prev,
      [side]: {
        ...prev[side],
        ...patch,
      },
    }));
  };

  const handleLogoFileChange = async (
    side: 'leftLogo' | 'rightLogo',
    e: ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMessage(null);

    try {
      const dataUrl = await processLogoFileToDataUrl(file);
      updateLogoSlot(side, {
        mode: 'custom',
        imageUrl: dataUrl,
      });
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to load logo image.');
    } finally {
      e.target.value = '';
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!parsedVideoId) {
      setErrorMessage(
        'Please enter a valid YouTube link (e.g., https://www.youtube.com/watch?v=...) or 11-character video ID.',
      );
      return;
    }

    const sanitized: KioskConfig = {
      ...draft,
      leftLogo: {
        ...draft.leftLogo,
        mode: draft.leftLogo.imageUrl.trim() ? 'custom' : 'placeholder',
        imageUrl: draft.leftLogo.imageUrl.trim(),
      },
      rightLogo: {
        ...draft.rightLogo,
        mode: draft.rightLogo.imageUrl.trim() ? 'custom' : 'placeholder',
        imageUrl: draft.rightLogo.imageUrl.trim(),
      },
    };

    onSave(sanitized);
    setSavedNotice(true);
    window.setTimeout(() => {
      setSavedNotice(false);
      onClose();
    }, 650);
  };

  const handleResetDefaults = () => {
    onReset();
    setDraft(DEFAULT_KIOSK_CONFIG);
    setErrorMessage(null);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="kiosk-settings-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#040612]/80 backdrop-blur-md sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl border border-[#8BA8FF]/30 bg-[#0B1230] text-[#F8FAFF] shadow-[0_24px_80px_rgba(0,0,0,0.75)] sm:rounded-2xl"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#8BA8FF]/20 px-6 py-4">
          <div>
            <h2
              id="kiosk-settings-title"
              style={{ fontFamily: 'var(--font-display)' }}
              className="text-xl font-semibold text-[#F8FAFF]"
            >
              Kiosk Operator Settings
            </h2>
            <p className="mt-0.5 text-xs text-[#B5C4E0]">
              Update the looping YouTube video and corner brand logos for this display.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close kiosk settings"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#8BA8FF]/25 bg-[#121D47] text-[#F8FAFF] transition-colors hover:border-[#F4C05A]/70 hover:text-[#F4C05A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="kiosk-scroll flex-1 space-y-6 overflow-y-auto px-6 py-5">
          {errorMessage && (
            <div className="flex items-start gap-2.5 rounded-lg border border-red-400/40 bg-red-950/40 px-4 py-3 text-sm text-red-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
              <span>{errorMessage}</span>
            </div>
          )}

          {savedNotice && (
            <div className="flex items-center gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-4 py-3 text-sm font-medium text-[#F0DC9B]">
              <Check className="h-4 w-4 shrink-0" />
              <span>Kiosk settings saved to this device.</span>
            </div>
          )}

          {/* YouTube Promotional Loop Section */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.08em] text-[#D4AF37] uppercase">
              Promotional YouTube Video
            </h3>
            <div>
              <label htmlFor="youtube-url-input" className="block text-sm font-medium text-[#F8F6F0]">
                YouTube URL or Video ID
              </label>
              <input
                id="youtube-url-input"
                type="text"
                value={draft.youtubeUrl}
                onChange={(e) => setDraft((prev) => ({ ...prev, youtubeUrl: e.target.value }))}
                placeholder="https://www.youtube.com/watch?v=..."
                className="mt-1.5 w-full rounded-lg border border-[#D4AF37]/25 bg-[#071021] px-3.5 py-2.5 text-sm text-[#F8F6F0] placeholder-[#6B7D9E] focus:border-[#D4AF37] focus:outline-none"
              />
              <p className="mt-1.5 text-xs text-[#A4B4CD]">
                {parsedVideoId ? (
                  <>
                    Detected Video ID:{' '}
                    <span className="font-mono text-[#E4C362]">{parsedVideoId}</span> (loops automatically)
                  </>
                ) : (
                  <span className="text-amber-300">
                    Enter a valid youtube.com, youtu.be, or 11-character video ID.
                  </span>
                )}
              </p>
            </div>

            <label className="flex min-h-[44px] cursor-pointer items-center justify-between gap-4 rounded-lg border border-[#D4AF37]/15 bg-[#0F1E3A]/60 px-4 py-2.5">
              <span className="text-sm text-[#F8F6F0]">Start video muted for reliable kiosk autoplay</span>
              <input
                type="checkbox"
                checked={draft.isMutedByDefault}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, isMutedByDefault: e.target.checked }))
                }
                className="h-5 w-5 accent-[#D4AF37]"
              />
            </label>
          </div>

          <hr className="border-[#D4AF37]/15" />

          {/* Corner Logo Controls */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.08em] text-[#D4AF37] uppercase">
              Corner Logos
            </h3>

            {(
              [
                { key: 'leftLogo' as const, title: 'Left Corner Logo' },
                { key: 'rightLogo' as const, title: 'Right Corner Logo' },
              ] as const
            ).map(({ key, title }) => {
              const slot = draft[key];
              return (
                <div
                  key={key}
                  className="space-y-2.5 rounded-xl border border-[#D4AF37]/15 bg-[#0F1E3A]/60 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#F8F6F0]">{title}</span>
                    {slot.imageUrl && (
                      <button
                        type="button"
                        onClick={() => updateLogoSlot(key, { mode: 'placeholder', imageUrl: '' })}
                        className="text-xs font-medium text-[#E4C362] underline-offset-4 hover:underline"
                      >
                        Restore Placeholder
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-[#D4AF37]/35 bg-[#071021] px-3.5 py-2 text-xs font-medium text-[#F8F6F0] transition-colors hover:border-[#D4AF37]">
                      <Upload className="h-3.5 w-3.5 text-[#D4AF37]" />
                      <span>Upload Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleLogoFileChange(key, e)}
                        className="sr-only"
                      />
                    </label>

                    <input
                      type="text"
                      value={slot.imageUrl.startsWith('data:') ? '' : slot.imageUrl}
                      onChange={(e) =>
                        updateLogoSlot(key, {
                          mode: e.target.value.trim() ? 'custom' : 'placeholder',
                          imageUrl: e.target.value,
                        })
                      }
                      placeholder={
                        slot.imageUrl.startsWith('data:')
                          ? 'Uploaded image active (or paste URL to replace)'
                          : 'Or paste image URL (https://...)'
                      }
                      className="min-w-[200px] flex-1 rounded-lg border border-[#D4AF37]/20 bg-[#071021] px-3 py-2 text-xs text-[#F8F6F0] placeholder-[#6B7D9E] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <hr className="border-[#D4AF37]/15" />

          {/* Display Stage Framing Mode */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold tracking-[0.08em] text-[#D4AF37] uppercase">
              Screen Framing Mode
            </h3>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {(
                [
                  {
                    value: 'responsive' as DisplayMode,
                    label: 'Responsive (All Screens)',
                    desc: 'Adapts automatically to mobile, tablet, desktop, and vertical displays',
                  },
                  {
                    value: 'portrait-fit' as DisplayMode,
                    label: '9:16 Vertical Stage',
                    desc: 'Centers a 1080×1920 vertical kiosk frame on widescreen monitors',
                  },
                ] as const
              ).map((option) => {
                const active = draft.displayMode === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setDraft((prev) => ({ ...prev, displayMode: option.value }))}
                    className={`rounded-xl border p-3 text-left transition-colors ${
                      active
                        ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F8F6F0]'
                        : 'border-[#D4AF37]/20 bg-[#071021]/60 text-[#A4B4CD] hover:border-[#D4AF37]/45'
                    }`}
                  >
                    <div className="text-xs font-semibold text-[#F8F6F0]">{option.label}</div>
                    <div className="mt-1 text-[11px] leading-snug text-[#A4B4CD]">{option.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Drawer Action Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D4AF37]/20 pt-4">
            <button
              type="button"
              onClick={handleResetDefaults}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#D4AF37]/25 px-4 py-2 text-xs font-medium text-[#A4B4CD] transition-colors hover:border-[#D4AF37]/60 hover:text-[#F8F6F0] whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Defaults</span>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] rounded-lg border border-[#D4AF37]/25 px-4 py-2 text-sm font-medium text-[#F8F6F0] transition-colors hover:bg-[#16294D] whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[44px] rounded-lg bg-[#D4AF37] px-5 py-2 text-sm font-semibold text-[#071021] transition-colors hover:bg-[#E4C362] whitespace-nowrap"
              >
                Save &amp; Apply
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
