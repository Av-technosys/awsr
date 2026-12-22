"use client";

import { ArrowUpRight, House } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { useLanguage } from "@/components/providers/language-provider";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  const { language, toggleLanguage } = useLanguage();
  const hindi = language === "hi";

  return (
    <div lang={language} className="flex min-h-dvh flex-col bg-background">
      <Container className="flex items-center justify-between gap-4 py-6 sm:py-8">
        <Logo compact />
        <button type="button" onClick={toggleLanguage} className="min-h-11 px-3 text-sm font-medium text-primary">
          {hindi ? "English" : "हिंदी"}
        </button>
      </Container>
      <main className="flex flex-1 items-center py-12 sm:py-20">
        <Container className="text-center">
          <p aria-hidden="true" className="font-secondary text-[clamp(7rem,20vw,14rem)] leading-none tracking-tight text-primary/10">404</p>
          <span className="sr-only">404</span>
          <p className="mt-6 text-xs font-medium tracking-widest text-secondary uppercase">{hindi ? "पेज नहीं मिला" : "Page not found"}</p>
          <h1 className="mx-auto mt-4 max-w-3xl font-secondary font-semibold text-balance text-primary">
            {hindi ? "यह पेज यहाँ मौजूद नहीं है।" : "We couldn’t find that page."}
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-8 text-text-secondary">
            {hindi ? "लिंक पुराना हो सकता है या पता गलत लिखा गया है। आप होम पेज पर लौट सकते हैं या हमसे संपर्क कर सकते हैं।" : "The link may be outdated, or the address may have been typed incorrectly. Let’s help you find your way back."}
          </p>
          <div className="mx-auto mt-8 flex max-w-sm flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
            <ButtonLink href="/" variant="secondary"><House aria-hidden="true" className="size-4" />{hindi ? "होम पेज पर जाएँ" : "Back to home"}</ButtonLink>
            <ButtonLink href="/contact" variant="outline">{hindi ? "संपर्क करें" : "Contact us"}<ArrowUpRight aria-hidden="true" className="size-4" /></ButtonLink>
          </div>
        </Container>
      </main>
    </div>
  );
}
