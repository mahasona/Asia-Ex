import type { ExhibitionLogoVariant } from '../types/kiosk';

interface ExhibitionLogoProps {
  variant: ExhibitionLogoVariant;
  accentColor?: string;
  className?: string;
}

/**
 * Bespoke architectural vector logos for each of the six Asia Exhibitions & Conventions
 * flagship trade shows, harmonized with per-exhibition immersive jewel-tone accents.
 */
export function ExhibitionLogo({
  variant,
  accentColor = '#F4C05A',
  className = 'w-14 h-14',
}: ExhibitionLogoProps) {
  switch (variant) {
    case 'motor-show':
      return (
        <svg
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <circle cx="40" cy="40" r="34" stroke={accentColor} strokeWidth="1.75" strokeOpacity="0.9" />
          <circle cx="40" cy="40" r="28" stroke={accentColor} strokeWidth="0.9" strokeOpacity="0.4" strokeDasharray="3 4" />
          <path
            d="M17 45.5C21.5 36.5 30.5 31 41.5 31C50.5 31 58.2 35.2 63.5 41.5L65 45.5H17Z"
            stroke="#F8FAFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M27 39.5H53.5" stroke={accentColor} strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="27.5" cy="47.5" r="5" fill="#0A122E" stroke={accentColor} strokeWidth="2" />
          <circle cx="53.5" cy="47.5" r="5" fill="#0A122E" stroke={accentColor} strokeWidth="2" />
          <path d="M40 12V16M25 16.5L27 19.5M55 16.5L53 19.5" stroke={accentColor} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'kedella-construction':
      return (
        <svg
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="11"
            y="11"
            width="58"
            height="58"
            rx="10"
            stroke={accentColor}
            strokeWidth="1.5"
            strokeOpacity="0.55"
          />
          <path
            d="M18 40L40 20L62 40"
            stroke={accentColor}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M25 36V58H55V36"
            stroke="#F8FAFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M35 58V44H45V58" stroke={accentColor} strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M29 31L40 21.5L51 31" stroke="#F8FAFF" strokeWidth="1.2" strokeOpacity="0.7" />
          <path d="M18 58H62" stroke={accentColor} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'wedding-show':
      return (
        <svg
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <circle cx="40" cy="40" r="34" stroke={accentColor} strokeWidth="1.4" strokeOpacity="0.55" />
          <circle cx="33" cy="44" r="14" stroke="#F8FAFF" strokeWidth="2.1" />
          <circle cx="47" cy="44" r="14" stroke={accentColor} strokeWidth="2.1" />
          <path
            d="M40 16L45.5 23.5L40 29L34.5 23.5L40 16Z"
            fill={accentColor}
            fillOpacity="0.24"
            stroke={accentColor}
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M31 24.5L34.5 23.5M49 24.5L45.5 23.5M40 12V15"
            stroke="#F8FAFF"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'art-of-living':
      return (
        <svg
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M17 62V36C17 23.2975 27.2975 13 40 13C52.7025 13 63 23.2975 63 36V62H17Z"
            stroke={accentColor}
            strokeWidth="1.75"
            strokeOpacity="0.9"
          />
          <path d="M40 13V26" stroke={accentColor} strokeWidth="1.5" />
          <path
            d="M32 33C32 28.5817 35.5817 25 40 25C44.4183 25 48 28.5817 48 33H32Z"
            fill={accentColor}
            fillOpacity="0.22"
            stroke={accentColor}
            strokeWidth="1.6"
          />
          <path
            d="M27 52H53M30 52V43C30 41.3431 31.3431 40 33 40H47C48.6569 40 50 41.3431 50 43V52"
            stroke="#F8FAFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M31 52V57M49 52V57" stroke="#F8FAFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'lifestyle-fair':
      return (
        <svg
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <circle cx="40" cy="40" r="34" stroke={accentColor} strokeWidth="1.4" strokeOpacity="0.55" />
          <path
            d="M40 15C45.5 23.5 48 31.5 40 40C32 31.5 34.5 23.5 40 15Z"
            stroke={accentColor}
            strokeWidth="1.9"
            fill={accentColor}
            fillOpacity="0.2"
          />
          <path
            d="M40 65C45.5 56.5 48 48.5 40 40C32 48.5 34.5 56.5 40 65Z"
            stroke="#F8FAFF"
            strokeWidth="1.8"
          />
          <path
            d="M15 40C23.5 34.5 31.5 32 40 40C31.5 48 23.5 45.5 15 40Z"
            stroke="#F8FAFF"
            strokeWidth="1.8"
          />
          <path
            d="M65 40C56.5 34.5 48.5 32 40 40C48.5 48 56.5 45.5 65 40Z"
            stroke={accentColor}
            strokeWidth="1.9"
            fill={accentColor}
            fillOpacity="0.2"
          />
          <circle cx="40" cy="40" r="4" fill={accentColor} />
        </svg>
      );

    case 'construct-exhibition':
      return (
        <svg
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <polygon
            points="40,12 65,25.5 65,54.5 40,68 15,54.5 15,25.5"
            stroke={accentColor}
            strokeWidth="1.6"
            strokeOpacity="0.65"
          />
          <path
            d="M26 55V35L35 30V55"
            stroke="#F8FAFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M35 55V23L46 28V55"
            stroke={accentColor}
            strokeWidth="2.1"
            fill={accentColor}
            fillOpacity="0.18"
            strokeLinejoin="round"
          />
          <path
            d="M46 55V37L55 33V55"
            stroke="#F8FAFF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M21 55H59" stroke={accentColor} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M38 33H43M38 39H43M38 45H43" stroke="#F8FAFF" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
  }
}
