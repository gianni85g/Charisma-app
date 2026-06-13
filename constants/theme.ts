import { Platform } from "react-native";

// On iOS, SF Pro Rounded gives the app warmth and personality vs the default SF Pro.
// On Android/web we leave fontFamily unset (undefined is a no-op in RN style arrays).
const headingFont = Platform.select({ ios: "ui-rounded", default: undefined });

const primary = "#4F46E5";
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
    tabIconSelected: primary,
    link: primary,
    background: "#FFFFFF",
    backgroundRoot: "#FFFFFF",
    backgroundDefault: "#F9FAFB",
    backgroundSecondary: "#F9FAFB",
    backgroundTertiary: "#F9FAFB",
    border: "#E5E7EB",
  },
  dark: {
    primary: "#818CF8",       // indigo-400 — legible on dark surfaces
    success: "#34D399",       // emerald-400
    warning: "#FBBF24",       // amber-400
    error: "#F87171",         // red-400
    text: "#F1F5F9",          // slate-100
    textSecondary: "#94A3B8", // slate-400
    buttonText: "#FFFFFF",
    tabIconDefault: "#64748B", // slate-500
    tabIconSelected: "#818CF8",
    link: "#818CF8",
    background: "#0F172A",          // slate-900
    backgroundRoot: "#0F172A",
    backgroundDefault: "#1E293B",   // slate-800 — card surfaces
    backgroundSecondary: "#1E293B",
    backgroundTertiary: "#334155",  // slate-700 — raised surfaces
    border: "#334155",              // slate-700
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
