import { Google_Sans, Montserrat, Open_Sans } from "next/font/google";
import localFont from "next/font/local";

export const googleSans = Google_Sans({
  subsets: ["latin"],
  variable: "--font-google-sans",
  display: "swap",
  adjustFontFallback: false,
});

export const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  weight: ["400", "600", "700"],
  display: "swap",
});

/** Local Bodoni Moda from `public/fonts/` */
export const bodoniModa = localFont({
  src: [
    {
      path: "../public/fonts/BodoniModa-VariableFont_opsz,wght.ttf",
      style: "normal",
      weight: "100 900",
    },
    {
      path: "../public/fonts/BodoniModa-Italic-VariableFont_opsz,wght.ttf",
      style: "italic",
      weight: "100 900",
    },
  ],
  variable: "--font-bodoni-moda",
  display: "swap",
});

/**
 * Desktop nav font. Proxima Nova is licensed — add .woff2 files to
 * `public/fonts/proxima-nova/` and switch to localFont (see next/font/local docs).
 * Montserrat is used as a close stand-in until then.
 */
export const proximaNova = Montserrat({
  subsets: ["latin"],
  variable: "--font-proxima-nova",
  weight: ["600", "700"],
  display: "swap",
});
