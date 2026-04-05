import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrains } from "@remotion/google-fonts/JetBrainsMono";

export const { fontFamily: inter } = loadInter("normal", {
  weights: ["400", "700", "900"],
  subsets: ["latin"],
});

export const { fontFamily: jetbrains } = loadJetBrains("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

// Colors
export const BG = "#0a0a0a";
export const GREEN = "#00ff88";
export const RED = "#ff3333";
export const AMBER = "#ffaa00";
export const WHITE = "#ffffff";
export const DIM = "#666666";
export const DARK_BG = "#111111";
