import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { TextureBackground } from "@/components/TextureBackground";
import { AmbientSound } from "@/components/AmbientSound";
import { Cursor } from "@/components/Cursor";
import { MotionConfig } from "framer-motion";

const cormorant = localFont({
  src: [
    {
      path: "../public/fonts/cormorant-garamond-v21-latin-300.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/cormorant-garamond-v21-latin-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/cormorant-garamond-v21-latin-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/cormorant-garamond-v21-latin-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/cormorant-garamond-v21-latin-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = localFont({
  src: [
    {
      path: "../public/fonts/inter-v20-latin-300.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/inter-v20-latin-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/inter-v20-latin-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/inter-v20-latin-600.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

const caveat = localFont({
  src: [
    {
      path: "../public/fonts/caveat-v23-latin-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/caveat-v23-latin-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/caveat-v23-latin-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/caveat-v23-latin-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-caveat",
  display: "swap",
});

const playfair = localFont({
  src: [
    {
      path: "../public/fonts/playfair-display-v40-latin-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/playfair-display-v40-latin-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/playfair-display-v40-latin-700.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/playfair-display-v40-latin-800.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/fonts/playfair-display-v40-latin-900.woff2",
      weight: "900",
      style: "normal",
    },
    {
      path: "../public/fonts/playfair-display-v40-latin-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SOCRATIS — The Museum of Thinking",
  description:
    "Don't outsource your judgment. Understand it. A dialectic mirror for the UNESCO Youth MIL Innovation Competition — an interactive museum of your own reasoning.",
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#1A1E29",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${caveat.variable} ${playfair.variable}`}
    >
      <body className="font-sans">
        <MotionConfig reducedMotion="user">
          <TextureBackground />
          {children}
          <AmbientSound />
          <Cursor />
        </MotionConfig>
      </body>
    </html>
  );
}
