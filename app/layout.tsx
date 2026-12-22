import type { Metadata } from "next";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { Hind, Lora, Mukta, Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/components/providers/motion-provider";
import { LanguageProvider } from "@/components/providers/language-provider";
import { ToastProvider } from "@/components/providers/toast-provider";
import { site } from "@/lib/site";
import "./globals.css";

config.autoAddCss = false;

const englishPrimary = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const englishSecondary = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

const hindiPrimary = Mukta({
  variable: "--font-mukta",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

const hindiSecondary = Hind({
  variable: "--font-hind",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: site.name,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${englishPrimary.variable} ${englishSecondary.variable} ${hindiPrimary.variable} ${hindiSecondary.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <MotionProvider><ToastProvider>{children}</ToastProvider></MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
