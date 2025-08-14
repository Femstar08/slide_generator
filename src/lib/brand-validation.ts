import { 
  BrandKit,
  BrandKitValidationError,
  BrandKitValidationResult 
} from '@/types/brand';

/**
 * Validates if a string is a valid CSS color
 */
export function isValidColor(color: string): boolean {
  if (typeof color !== 'string') return false;
  
  // Check for hex colors
  if (/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color)) {
    return true;
  }
  
  // Check for rgb/rgba colors
  if (/^rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(,\s*[\d.]+)?\s*\)$/.test(color)) {
    return true;
  }
  
  // Check for hsl/hsla colors
  if (/^hsla?\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*(,\s*[\d.]+)?\s*\)$/.test(color)) {
    return true;
  }
  
  // Check for named colors (basic set)
  const namedColors = [
    'black', 'white', 'red', 'green', 'blue', 'yellow', 'orange', 'purple',
    'pink', 'brown', 'gray', 'grey', 'transparent'
  ];
  
  return namedColors.includes(color.toLowerCase());
}

/**
 * Validates if a string is a valid font family
 */
export function isValidFont(font: string): boolean {
  if (typeof font !== 'string' || font.trim().length === 0) {
    return false;
  }
  
  // Basic validation - font should not contain invalid characters
  return !/[<>{}\\]/.test(font);
}

/**
 * Validates if a number is a valid spacing value
 */
export function isValidSpacing(spacing: number): boolean {
  return typeof spacing === 'number' && spacing >= 0 && spacing <= 1000;
}

/**
 * Validates if a string is a valid file path
 */
export function isValidFilePath(path: string): boolean {
  if (typeof path !== 'string' || path.trim().length === 0) {
    return false;
  }
  
  // Basic path validation - should start with / or be a relative path
  return /^(\/|\.\/|\.\.\/|\w)/.test(path) && !/[<>"|*?]/.test(path);
}

/**
 * Validates brand fonts object
 */
export function validateBrandFonts(fonts: unknown): BrandKitValidationError[] {
  const errors: BrandKitValidationError[] = [];
  
  if (typeof fonts !== 'object' || fonts === null) {
    errors.push({
      field: 'fonts',
      message: 'Fonts must be an object',
      value: fonts
    });
    return errors;
  }
  
  const fontsObj = fonts as Record<string, unknown>;
  
  if (!isValidFont(fontsObj.heading as string)) {
    errors.push({
      field: 'fonts.heading',
      message: 'Heading font must be a valid font family string',
      value: fontsObj.heading
    });
  }
  
  if (!isValidFont(fontsObj.body as string)) {
    errors.push({
      field: 'fonts.body',
      message: 'Body font must be a valid font family string',
      value: fontsObj.body
    });
  }
  
  if (!isValidFont(fontsObj.mono as string)) {
    errors.push({
      field: 'fonts.mono',
      message: 'Mono font must be a valid font family string',
      value: fontsObj.mono
    });
  }
  
  return errors;
}

/**
 * Validates brand colors object
 */
export function validateBrandColors(colors: unknown): BrandKitValidationError[] {
  const errors: BrandKitValidationError[] = [];
  
  if (typeof colors !== 'object' || colors === null) {
    errors.push({
      field: 'colors',
      message: 'Colors must be an object',
      value: colors
    });
    return errors;
  }
  
  const colorsObj = colors as Record<string, unknown>;
  const requiredColors = ['primary', 'secondary', 'accent', 'background', 'muted'];
  
  for (const colorName of requiredColors) {
    if (!isValidColor(colorsObj[colorName] as string)) {
      errors.push({
        field: `colors.${colorName}`,
        message: `${colorName} must be a valid CSS color`,
        value: colorsObj[colorName]
      });
    }
  }
  
  return errors;
}

/**
 * Validates brand logos object
 */
export function validateBrandLogos(logos: unknown): BrandKitValidationError[] {
  const errors: BrandKitValidationError[] = [];
  
  if (typeof logos !== 'object' || logos === null) {
    errors.push({
      field: 'logos',
      message: 'Logos must be an object',
      value: logos
    });
    return errors;
  }
  
  const logosObj = logos as Record<string, unknown>;
  
  if (!isValidFilePath(logosObj.dark as string)) {
    errors.push({
      field: 'logos.dark',
      message: 'Dark logo must be a valid file path',
      value: logosObj.dark
    });
  }
  
  if (!isValidFilePath(logosObj.light as string)) {
    errors.push({
      field: 'logos.light',
      message: 'Light logo must be a valid file path',
      value: logosObj.light
    });
  }
  
  return errors;
}

/**
 * Validates brand spacing object
 */
export function validateBrandSpacing(spacing: unknown): BrandKitValidationError[] {
  const errors: BrandKitValidationError[] = [];
  
  if (typeof spacing !== 'object' || spacing === null) {
    errors.push({
      field: 'spacing',
      message: 'Spacing must be an object',
      value: spacing
    });
    return errors;
  }
  
  const spacingObj = spacing as Record<string, unknown>;
  const requiredSpacing = ['small', 'medium', 'large'];
  
  for (const spacingName of requiredSpacing) {
    if (!isValidSpacing(spacingObj[spacingName] as number)) {
      errors.push({
        field: `spacing.${spacingName}`,
        message: `${spacingName} spacing must be a valid number between 0 and 1000`,
        value: spacingObj[spacingName]
      });
    }
  }
  
  return errors;
}

/**
 * Validates chart series palette array
 */
export function validateChartSeriesPalette(palette: unknown): BrandKitValidationError[] {
  const errors: BrandKitValidationError[] = [];
  
  if (!Array.isArray(palette)) {
    errors.push({
      field: 'chartSeriesPalette',
      message: 'Chart series palette must be an array',
      value: palette
    });
    return errors;
  }
  
  if (palette.length === 0) {
    errors.push({
      field: 'chartSeriesPalette',
      message: 'Chart series palette must contain at least one color',
      value: palette
    });
    return errors;
  }
  
  palette.forEach((color, index) => {
    if (!isValidColor(color as string)) {
      errors.push({
        field: `chartSeriesPalette[${index}]`,
        message: `Chart series color at index ${index} must be a valid CSS color`,
        value: color
      });
    }
  });
  
  return errors;
}

/**
 * Comprehensive brand kit validation
 */
export function validateBrandKit(brandKit: unknown): BrandKitValidationResult {
  const errors: BrandKitValidationError[] = [];
  
  if (typeof brandKit !== 'object' || brandKit === null) {
    return {
      isValid: false,
      errors: [{
        field: 'root',
        message: 'Brand kit must be an object',
        value: brandKit
      }]
    };
  }
  
  const kit = brandKit as Record<string, unknown>;
  
  // Validate required string fields
  if (typeof kit.id !== 'string' || kit.id.trim().length === 0) {
    errors.push({
      field: 'id',
      message: 'ID must be a non-empty string',
      value: kit.id
    });
  } else if (!/^[a-z0-9-]+$/.test(kit.id)) {
    errors.push({
      field: 'id',
      message: 'ID must contain only lowercase letters, numbers, and hyphens',
      value: kit.id
    });
  }
  
  if (typeof kit.displayName !== 'string' || kit.displayName.trim().length === 0) {
    errors.push({
      field: 'displayName',
      message: 'Display name must be a non-empty string',
      value: kit.displayName
    });
  }
  
  // Validate nested objects
  errors.push(...validateBrandFonts(kit.fonts));
  errors.push(...validateBrandColors(kit.colors));
  errors.push(...validateBrandLogos(kit.logos));
  errors.push(...validateBrandSpacing(kit.spacing));
  errors.push(...validateChartSeriesPalette(kit.chartSeriesPalette));
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Type guard to check if an object is a valid BrandKit
 */
export function isBrandKit(obj: unknown): obj is BrandKit {
  const result = validateBrandKit(obj);
  return result.isValid;
}

/**
 * Creates a default brand kit for testing or fallback purposes
 */
export function createDefaultBrandKit(): BrandKit {
  return {
    id: 'default',
    displayName: 'Default Brand',
    fonts: {
      heading: 'system-ui, -apple-system, sans-serif',
      body: 'system-ui, -apple-system, sans-serif',
      mono: 'ui-monospace, monospace'
    },
    colors: {
      primary: '#3b82f6',
      secondary: '#64748b',
      accent: '#10b981',
      background: '#ffffff',
      muted: '#f8fafc'
    },
    logos: {
      dark: '/logos/default-dark.svg',
      light: '/logos/default-light.svg'
    },
    spacing: {
      small: 8,
      medium: 16,
      large: 24
    },
    chartSeriesPalette: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']
  };
}