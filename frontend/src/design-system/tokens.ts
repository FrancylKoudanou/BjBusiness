/**
 * BJ Business Design System — Palette, Typographies, Rayons & Classes utilitaires.
 * Source de vérité unique utilisée dans toute l'application.
 */

export const BJ_COLORS = {
  ivoryWarm: "#F4F0E8", // Fond principal
  ivorySoft: "#FAF8F3", // Surface secondaire
  ivoryMuted: "#E7E1D4", // Surface creusée
  noirDeep: "#202522", // Textes et contrastes
  noirCard: "#181C1A", // Surface sombre secondaire
  terracotta: "#E76A38", // Actions et accents
  terracottaHover: "#D35928",
  terracottaTint: "rgba(231, 106, 56, 0.12)",
  white: "#FFFFFF", // Cartes & contrastes lumineux
  textMuted: "rgba(32, 37, 34, 0.62)",
  borderSubtle: "rgba(32, 37, 34, 0.12)",
  borderStrong: "rgba(32, 37, 34, 0.24)",
} as const;

export const BJ_FONTS = {
  display: '"Sora", "Manrope", system-ui, sans-serif',
  sans: '"Inter", system-ui, sans-serif',
  mono: '"IBM Plex Mono", ui-monospace, SFMono-Regular, monospace',
} as const;

export const BJ_CLASSES = {
  page: "bj-page",
  container: "bj-container",
  eyebrow: "bj-eyebrow",
  displayXl: "bj-display-xl",
  displayLg: "bj-display-lg",
  headingMd: "bj-heading-md",
  body: "bj-body",
  bodyMuted: "bj-body-muted",
  mono: "bj-mono",
  monoTag: "bj-mono-tag",
  card: "bj-card",
  cardDark: "bj-card-dark",
  btnAccent: "bj-btn bj-btn-accent",
  btnDark: "bj-btn bj-btn-dark",
  btnWhite: "bj-btn bj-btn-white",
  btnOutline: "bj-btn bj-btn-outline",
  pill: "bj-pill",
  pillActive: "bj-pill bj-pill-active",
  sticker: "bj-sticker",
  dockGlass: "bj-dock-glass",
} as const;

export type BjClassKey = keyof typeof BJ_CLASSES;
