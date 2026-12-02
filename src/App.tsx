import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EXHIBITIONS } from './data/exhibitions';
import type { KioskConfig } from './types/kiosk';
import { loadKioskConfig, resetKioskConfig, saveKioskConfig } from './utils/storage';
import { KioskHeader } from './components/KioskHeader';
import { PromoVideoPlayer } from './components/PromoVideoPlayer';
import { ExhibitionGrid } from './components/ExhibitionGrid';
import { ExhibitionDetailView } from './components/ExhibitionDetailView';
import { KioskSettingsDrawer } from './components/KioskSettingsDrawer';

function getExhibitionIdFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash.startsWith('exhibition/')) return null;
  const slug = hash.slice('exhibition/'.length);
  const match = EXHIBITIONS.find((item) => item.slug === slug || item.id === slug);
  return match ? match.id : null;
}

export default function App() {
  const [config, setConfig] = useState<KioskConfig>(() => loadKioskConfig());
  const [selectedExhibitionId, setSelectedExhibitionId] = useState<string | null>(() =>
    getExhibitionIdFromHash(),
  );
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const selectedIndex = useMemo(
    () => EXHIBITIONS.findIndex((item) => item.id === selectedExhibitionId),
    [selectedExhibitionId],
  );
  const selectedExhibition = selectedIndex >= 0 ? EXHIBITIONS[selectedIndex] : null;

  // Sync URL hash and scroll to top when switching views
  const navigateToExhibition = useCallback((id: string | null) => {
    setSelectedExhibitionId(id);
    if (typeof window === 'undefined') return;
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (id) {
      const target = EXHIBITIONS.find((item) => item.id === id);
      if (target) {
        const nextHash = `#exhibition/${target.slug}`;
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, '', nextHash);
        }
      }
    } else if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  useEffect(() => {
    const handleHashOrPop = () => {
      setSelectedExhibitionId(getExhibitionIdFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', handleHashOrPop);
    window.addEventListener('hashchange', handleHashOrPop);
    return () => {
      window.removeEventListener('popstate', handleHashOrPop);
      window.removeEventListener('hashchange', handleHashOrPop);
    };
  }, []);

  // Keyboard shortcut Ctrl+Shift+K / Cmd+Shift+K for kiosk operators
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsSettingsOpen((open) => !open);
      } else if (event.key === 'Escape' && isSettingsOpen) {
        setIsSettingsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSettingsOpen]);

  const handleNavigateRelative = useCallback(
    (direction: -1 | 1) => {
      if (selectedIndex < 0) return;
      const nextIdx = (selectedIndex + direction + EXHIBITIONS.length) % EXHIBITIONS.length;
      navigateToExhibition(EXHIBITIONS[nextIdx].id);
    },
    [selectedIndex, navigateToExhibition],
  );

  const handleSaveConfig = useCallback((nextConfig: KioskConfig) => {
    setConfig(nextConfig);
    saveKioskConfig(nextConfig);
  }, []);

  const handleResetConfig = useCallback(() => {
    const fresh = resetKioskConfig();
    setConfig(fresh);
  }, []);

  const isPortraitFit = config.displayMode === 'portrait-fit';

  return (
    <div
      className={
        isPortraitFit
          ? 'flex min-h-dvh w-full items-stretch justify-center bg-[#040612]'
          : 'min-h-dvh w-full bg-[#040612]'
      }
    >
      <main
        className={`kiosk-canvas relative flex min-h-dvh w-full flex-col ${
          isPortraitFit
            ? 'max-w-[calc(100dvh*9/16)] sm:border-x sm:border-[#8BA8FF]/20 sm:shadow-[0_0_90px_rgba(32,74,186,0.28)]'
            : ''
        }`}
      >
        {/* Persistent Institutional Header: Left Logo | Welcome Headline | Right Logo */}
        <KioskHeader
          leftLogo={config.leftLogo}
          rightLogo={config.rightLogo}
          onUnlockSettings={() => setIsSettingsOpen(true)}
          onHomeClick={() => navigateToExhibition(null)}
          isDetailView={Boolean(selectedExhibition)}
        />

        {/* Single-Page View Transition: Home Showcase <-> Exhibition Details */}
        <div className="relative flex flex-1 flex-col">
          <AnimatePresence mode="wait" initial={false}>
            {selectedExhibition ? (
              <motion.div
                key={selectedExhibition.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-1 flex-col"
              >
                <ExhibitionDetailView
                  exhibition={selectedExhibition}
                  currentIndex={selectedIndex}
                  totalCount={EXHIBITIONS.length}
                  onBack={() => navigateToExhibition(null)}
                  onNavigateRelative={handleNavigateRelative}
                />
              </motion.div>
            ) : (
              <motion.div
                key="kiosk-home"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-1 flex-col"
              >
                <PromoVideoPlayer
                  youtubeUrl={config.youtubeUrl}
                  defaultMuted={config.isMutedByDefault}
                />
                <ExhibitionGrid
                  exhibitions={EXHIBITIONS}
                  onSelectExhibition={(id) => navigateToExhibition(id)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Discreet Operator Settings Drawer (5-tap Left Logo or Ctrl+Shift+K) */}
      <KioskSettingsDrawer
        isOpen={isSettingsOpen}
        config={config}
        onSave={handleSaveConfig}
        onReset={handleResetConfig}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
}
