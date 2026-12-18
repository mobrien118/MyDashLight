// Each kid's color, by their place in the kids list set up in Home Assistant.

export interface KidColor {
  /** Borders, dots and links. */
  color: string;
  /** "18,135,122", for tints. */
  rgb: string;
  /** Text on a tinted card: a CSS variable, so it follows the board's light or dark colors. */
  ink: string;
}

const PALETTE: KidColor[] = [
  { color: "#12877A", rgb: "18,135,122", ink: "var(--kid-ink-0)" },
  { color: "#2D5FC4", rgb: "45,95,196", ink: "var(--kid-ink-1)" },
  { color: "#B83E8A", rgb: "184,62,138", ink: "var(--kid-ink-2)" },
  { color: "#B35C00", rgb: "179,92,0", ink: "var(--kid-ink-3)" },
  { color: "#6B4FBB", rgb: "107,79,187", ink: "var(--kid-ink-4)" },
  { color: "#3F7D20", rgb: "63,125,32", ink: "var(--kid-ink-5)" },
];

export function kidColor(index: number): KidColor {
  return PALETTE[((index % PALETTE.length) + PALETTE.length) % PALETTE.length]!;
}

/** The parents' dot, and its tint, as CSS variables that follow light or dark. */
export const DRIVER_DOT = "var(--own-dot)";
export const DRIVER_RGB = "var(--own-rgb)";
