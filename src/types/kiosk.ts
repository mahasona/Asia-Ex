export type ExhibitionLogoVariant =
  | 'motor-show'
  | 'kedella-construction'
  | 'wedding-show'
  | 'art-of-living'
  | 'lifestyle-fair'
  | 'construct-exhibition';

export interface ExhibitionHighlight {
  title: string;
  detail: string;
}

export interface ExhibitionAccent {
  glow: string;
  surfaceTint: string;
  borderTint: string;
  accentColor: string;
}

export interface Exhibition {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: string;
  edition: string;
  dates: string;
  venue: string;
  hallInfo: string;
  openingHours: string;
  logoVariant: ExhibitionLogoVariant;
  logoImage?: string;
  cardTheme?: 'dark' | 'light';
  cardBgClass?: string;
  hideCardMeta?: boolean;
  buttonVariant?: 'filled' | 'outline';
  cardShine?: boolean;
  heroImage: string;
  heroVideoUrl?: string;
  registrationUrl?: string;
  accent: ExhibitionAccent;
  overview: string[];
  highlights: ExhibitionHighlight[];
}

export interface LogoSlotConfig {
  mode: 'placeholder' | 'custom';
  imageUrl: string;
  label: string;
}

export type DisplayMode = 'responsive' | 'portrait-fit';

export interface KioskConfig {
  version?: number;
  youtubeUrl: string;
  isMutedByDefault: boolean;
  leftLogo: LogoSlotConfig;
  rightLogo: LogoSlotConfig;
  displayMode: DisplayMode;
}
