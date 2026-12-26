// Los demos originales usan fuentes de macOS. Acá se cargan equivalentes de
// Google Fonts para que se vean igual en cualquier sistema operativo.
import { loadFont as cargarInter } from "@remotion/google-fonts/Inter";
import { loadFont as cargarMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as cargarPlayfair } from "@remotion/google-fonts/PlayfairDisplay";

cargarInter("normal", {
  weights: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});
cargarMono("normal", { weights: ["400", "600", "700"], subsets: ["latin"] });
cargarPlayfair("normal", { weights: ["400", "700"], subsets: ["latin"] });
