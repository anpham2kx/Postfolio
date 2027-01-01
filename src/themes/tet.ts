import { TetEffects, TetRecord } from "@/components/tet-effects";
import type { SiteTheme } from "./types";

export const tet: SiteTheme = {
  id: "tet", name: "Phố cổ đêm giao thừa",
  background: "/themes/tet/background-cartoon.webp",
  music: "/themes/tet/music-2027.m4a",
  colors: {
    "--cover": "#721c25", "--accent": "#9b2836", "--accent-hover": "#771e2b",
    "--accent-soft": "#faeee6", "--paper": "#fffdf6", "--paper-alt": "#f5eddf",
    "--input": "#fcf8ef", "--text": "#402b26", "--muted": "#76695d", "--line": "#ded1b9",
  },
  Effects: TetEffects, Record: TetRecord,
};
