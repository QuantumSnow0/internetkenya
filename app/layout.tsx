import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { bodoniModa, googleSans, openSans, proximaNova } from "@/lib/fonts";
import { theme, themeCssVars } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "internet-ke",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${googleSans.variable} ${openSans.variable} ${bodoniModa.variable} ${proximaNova.variable}`}
      style={themeCssVars(theme)}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
