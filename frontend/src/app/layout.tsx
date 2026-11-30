import type { Metadata } from "next";
import localFont from "next/font/local";
import { AuthProvider } from "@/lib/auth";
import "./globals.css";

// The three typefaces are served from src/fonts rather than fetched from
// Google Fonts while the app builds. next/font/google downloads them at build
// time, which failed twice with an unhelpful null dereference and reddened CI
// on a commit that changed nothing but a .mailmap. It also sat badly with the
// rest of this system, which needs no network at all. See src/fonts/OFL.txt.
//
// Each file is the variable font, one per family, so a single 26-36 KB file
// covers every weight the application asks for. The declared range is the
// set of weights next/font/google used to serve, not the font's full axis:
// widening it would change how an unspecified font-weight resolves, which
// silently lightened every display heading when it was first tried.

// Drawn by Rosetta for scholarly publishing in India; Latin and Devanagari
// come from the same family, which an Indian examination board will need.
// Only the latin subset is vendored here, which is what this app requested
// from Google Fonts before the switch -- adding Devanagari means adding one
// more file, not changing any code.
const display = localFont({
  src: "../fonts/Eczar-Variable.woff2",
  weight: "500 700",
  variable: "--font-display",
  display: "swap",
});

// A grotesque drawn for print forms. This application is mostly dense tables
// at 12-13px, which is exactly where it holds.
const body = localFont({
  src: "../fonts/Archivo-Variable.woff2",
  weight: "400 600",
  variable: "--font-body",
  display: "swap",
});

// Even colour across 64 characters, so a SHA-256 digest reads as a woven band
// rather than noise, with 0/O and 1/l kept apart for hash comparison by eye.
const mono = localFont({
  src: "../fonts/SplineSansMono-Variable.woff2",
  weight: "400 500",
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SecureLock — Examination Custody Register",
  description:
    "Questions are sealed as they are written, every hand-off is recorded, and the finished paper does not open until the contract's hour.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
