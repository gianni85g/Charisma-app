import { Platform } from "react-native";

// On iOS, SF Pro Rounded gives the app warmth and personality vs the default SF Pro.
// On Android/web we leave fontFamily unset (undefined is a no-op in RN style arrays).
const headingFont = Platform.select({ ios: "ui-rounded", default: undefined });

// Charisma brand palette — source of truth: docs/brand-dark-mode-plan.md
// (Logo/charisma-logo-sorgente.md). Light mode uses the exact brand hexes;
// dark mode uses the lightened *Dark variants (full-saturation brand colors
// vibrate on a navy field).
export const BrandColors = {
  navy: "#13213F",
  presence: "#0EA5A0", // Calm Presence (teal)
  expression: "#7C3AED", // Clear Communication (purple) — also the interactive primary
  connection: "#E05A2B", // Real Connection (orange)
  white: "#FFFFFF",
  presenceDark: "#2DD4BF",
  expressionDark: "#A78BFA",
  connectionDark: "#FB7E54",
};

const primary = BrandColors.expression; // brand purple (was indigo #4F46E5)
const success = "#10B981";
const warning = "#F59E0B";
const error = "#EF4444";

export const Colors = {
  light: {
    primary: primary,
    success: success,
    warning: warning,
    error: error,
    text: "#1F2937",
    textSecondary: "#6B7280",
    buttonText: "#FFFFFF",
    tabIconDefault: "#6B7280",
    tabIconSelected: BrandColors.navy, // nav-active = brand ink, not purple (purple is reserved for the Expression module)
    link: primary,
    onWarningTint: "#B45309", // accessible amber text/icon ON a warning tint
    onSuccessTint: "#047857", // accessible emerald text/icon ON a success tint
    background: "#FFFFFF",
    backgroundRoot: "#FFFFFF",
    backgroundDefault: "#F9FAFB",
    backgroundSecondary: "#F9FAFB",
    backgroundTertiary: "#F9FAFB",
    border: "#E5E7EB",
  },
  dark: {
    // Brand navy dark theme (ROADMAP §17). Accents are the lightened brand
    // variants so they don't vibrate on the navy field.
    primary: BrandColors.expressionDark, // #A78BFA — lightened brand purple
    success: "#34D399",       // emerald-400
    warning: "#FBBF24",       // amber-400
    error: "#F87171",         // red-400
    text: "#F1F5F9",          // slate-100
    textSecondary: "#93A4C0", // muted slate on navy
    buttonText: "#FFFFFF",
    tabIconDefault: "#64748B", // slate-500
    tabIconSelected: "#F1F5F9", // nav-active = near-white ink on navy (not purple)
    link: BrandColors.expressionDark,
    onWarningTint: "#FBBF24", // lighter amber — legible on a warning tint over navy
    onSuccessTint: "#34D399", // lighter emerald — legible on a success tint over navy
    background: BrandColors.navy,   // #13213F — brand navy page
    backgroundRoot: BrandColors.navy,
    backgroundDefault: "#1C2C50",   // navy card surface
    backgroundSecondary: "#1C2C50",
    backgroundTertiary: "#24375F",  // raised navy surface
    border: "#2A3C61",              // hairline on navy
  },
};

// Accessible text/icon colors for use ON the warning/success tints. The theme
// warning (#F59E0B) and success (#10B981) tokens fail 4.5:1 contrast as text on
// their own light fills, so these darkened variants are used for streak/bonus
// labels instead. Shared by HomeScreen and ProgressScreen.
export const AccessibleAmber = "#B45309"; // darkened amber — on warning tint
export const AccessibleEmerald = "#047857"; // darkened emerald — on success tint

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  inputHeight: 48,
  buttonHeight: 52,
};

export const BorderRadius = {
  small: 8,
  medium: 12,
  large: 16,
  full: 9999,
};

export const Typography = {
  h1: {
    fontSize: 32,
    fontWeight: "700" as const,
    fontFamily: headingFont,
  },
  h2: {
    fontSize: 24,
    fontWeight: "600" as const,
    fontFamily: headingFont,
  },
  h3: {
    fontSize: 18,
    fontWeight: "600" as const,
    fontFamily: headingFont,
  },
  h4: {
    fontSize: 16,
    fontWeight: "600" as const,
    fontFamily: headingFont,
  },
  body: {
    fontSize: 16,
    fontWeight: "400" as const,
  },
  small: {
    fontSize: 13,
    fontWeight: "400" as const,
  },
  caption: {
    fontSize: 14,
    fontWeight: "400" as const,
  },
  link: {
    fontSize: 16,
    fontWeight: "500" as const,
  },
  button: {
    fontSize: 16,
    fontWeight: "600" as const,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
