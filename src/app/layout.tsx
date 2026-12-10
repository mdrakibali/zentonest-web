import type { Metadata } from "next";
import { Geist_Mono, Manrope, Noto_Sans_Bengali } from "next/font/google";

import "@/app/globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { metadataBase } from "@/lib/page-metadata";
import { cn } from "@/lib/utils";
import type { RootLayoutProps } from "@/types/layout.type";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  variable: "--font-bengali",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: "ZentoNest | Software Design & Development Studio",
    template: "%s | ZentoNest",
  },
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={cn(
        "font-sans",
        manrope.variable,
        geistMono.variable,
        notoSansBengali.variable,
      )}
    >
      <body>
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
