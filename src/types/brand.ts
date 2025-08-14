export interface BrandFonts {
  heading: string;
  body: string;
  mono: string;
}

export interface BrandColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  muted: string;
}

export interface BrandLogos {
  dark: string;
  light: string;
}

export interface BrandSpacing {
  small: number;
  medium: number;
  large: number;
}

export interface BrandKit {
  id: string;
  displayName: string;
  fonts: BrandFonts;
  colors: BrandColors;
  logos: BrandLogos;
  spacing: BrandSpacing;
  chartSeriesPalette: string[];
}

export interface BrandKitValidationError {
  field: string;
  message: string;
  value?: unknown;
}

export interface BrandKitValidationResult {
  isValid: boolean;
  errors: BrandKitValidationError[];
}

// Type guards for runtime validation
export type BrandKitPartial = Partial<BrandKit>;
export type BrandKitRequired = Required<BrandKit>;