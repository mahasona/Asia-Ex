import type { KioskConfig } from '../types/kiosk';
import { DEFAULT_YOUTUBE_URL, PREVIOUS_DEFAULT_YOUTUBE_URL } from './youtube';

const STORAGE_KEY = 'aecl_kiosk_config_v1';

const CONFIG_VERSION = 2;

export const DEFAULT_KIOSK_CONFIG: KioskConfig = {
  version: CONFIG_VERSION,
  youtubeUrl: DEFAULT_YOUTUBE_URL,
  isMutedByDefault: true,
  leftLogo: {
    mode: 'custom',
    imageUrl: '/assets/aistudio/Asia_6bfcc731.png',
    label: 'Asia Exhibitions & Conventions (Pvt) Ltd Logo',
  },
  rightLogo: {
    mode: 'custom',
    imageUrl: '/assets/aistudio/logoloadin_c8fdcadb.png',
    label: 'Asia Exhibition 20th Anniversary Logo',
  },
  displayMode: 'responsive',
};

export function loadKioskConfig(): KioskConfig {
  if (typeof window === 'undefined') return DEFAULT_KIOSK_CONFIG;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_KIOSK_CONFIG;

    const parsed = JSON.parse(raw) as Partial<KioskConfig>;
    const savedLeftUrl =
      typeof parsed.leftLogo?.imageUrl === 'string' ? parsed.leftLogo.imageUrl.trim() : '';
    const hasCustomLeft = parsed.leftLogo?.mode === 'custom' && Boolean(savedLeftUrl);
    const savedRightUrl =
      typeof parsed.rightLogo?.imageUrl === 'string' ? parsed.rightLogo.imageUrl.trim() : '';
    const hasCustomRight = parsed.rightLogo?.mode === 'custom' && Boolean(savedRightUrl);
    const savedYoutubeUrl =
      typeof parsed.youtubeUrl === 'string' ? parsed.youtubeUrl.trim() : '';
    const isCurrentVersion = parsed.version === CONFIG_VERSION;

    return {
      version: CONFIG_VERSION,
      youtubeUrl:
        savedYoutubeUrl.length > 0 && savedYoutubeUrl !== PREVIOUS_DEFAULT_YOUTUBE_URL
          ? savedYoutubeUrl
          : DEFAULT_KIOSK_CONFIG.youtubeUrl,
      isMutedByDefault:
        typeof parsed.isMutedByDefault === 'boolean'
          ? parsed.isMutedByDefault
          : DEFAULT_KIOSK_CONFIG.isMutedByDefault,
      leftLogo: hasCustomLeft
        ? {
            mode: 'custom',
            imageUrl: savedLeftUrl,
            label:
              typeof parsed.leftLogo?.label === 'string' && parsed.leftLogo.label.trim()
                ? parsed.leftLogo.label
                : DEFAULT_KIOSK_CONFIG.leftLogo.label,
          }
        : DEFAULT_KIOSK_CONFIG.leftLogo,
      rightLogo: hasCustomRight
        ? {
            mode: 'custom',
            imageUrl: savedRightUrl,
            label:
              typeof parsed.rightLogo?.label === 'string' && parsed.rightLogo.label.trim()
                ? parsed.rightLogo.label
                : DEFAULT_KIOSK_CONFIG.rightLogo.label,
          }
        : DEFAULT_KIOSK_CONFIG.rightLogo,
      displayMode:
        isCurrentVersion && parsed.displayMode === 'portrait-fit'
          ? 'portrait-fit'
          : 'responsive',
    };
  } catch {
    return DEFAULT_KIOSK_CONFIG;
  }
}

export function saveKioskConfig(config: KioskConfig): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...config, version: CONFIG_VERSION }),
    );
    return true;
  } catch {
    return false;
  }
}

export function resetKioskConfig(): KioskConfig {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage removal errors
    }
  }
  return DEFAULT_KIOSK_CONFIG;
}

/**
 * Converts an uploaded logo image file to a resized PNG/WebP data URL
 * so it stays compact inside localStorage without losing sharpness.
 */
export function processLogoFileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file (PNG, JPG, SVG, or WebP).'));
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      reject(new Error('Image file must be under 4 MB.'));
      return;
    }

    // Preserve SVG logos directly as data URLs
    if (file.type === 'image/svg+xml') {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result);
        } else {
          reject(new Error('Could not read SVG file.'));
        }
      };
      reader.onerror = () => reject(new Error('Failed to read SVG file.'));
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDimension = 420;
        let { width, height } = img;

        if (width > maxDimension || height > maxDimension) {
          const scale = Math.min(maxDimension / width, maxDimension / height);
          width = Math.round(width * scale);
          height = Math.round(height * scale);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Unable to process logo image.'));
          return;
        }
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/png'));
      };
      img.onerror = () => reject(new Error('Could not decode selected image.'));
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      } else {
        reject(new Error('Failed to load image data.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}
