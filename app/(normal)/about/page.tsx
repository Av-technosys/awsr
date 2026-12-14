"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { site } from "@/lib/site";
import { copy, galleryCategories, missionItems } from "./content";

export default function About() {
  const { language } = useLanguage();
  const text = copy[language];
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedPhoto =
    selectedIndex !== null ? galleryCategories[selectedIndex] : null;

  function showPrevious() {
    setSelectedIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + galleryCategories.length) % galleryCategories.length
    );
  }

  function showNext() {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + 1) % galleryCategories.length
    );
  }

  return (
    <main lang={language} className="flex-1">
      <section className="border-b border-border bg-section-bg">
        <Container className="pt-8 pb-10 sm:pt-10 sm:pb-14 lg:pb-16">
          <nav
            aria-label={language === "hi" ? "ब्रेडक्रंब" : "Breadcrumb"}
            className="flex items-center gap-3 text-xs text-text-secondary"
          >
            <Link href="/" className="hover:text-primary">
              {text.home}
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-primary">
              {text.title}
            </span>
          </nav>

          <div className="mt-10 grid gap-7 lg:mt-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <p className="text-xs font-medium tracking-widest text-secondary uppercase">
                {language === "hi" ? site.nameHi : site.name}
              </p>
              <h1 className="mt-4 font-secondary font-normal text-primary">
                {text.title}
              </h1>
            </div>
            <p className="max-w-xl text-base leading-8 text-text-secondary sm:text-lg">
              {text.introduction}
            </p>
          </div>

          <nav
            aria-label={language === "hi" ? "इस पृष्ठ पर" : "On this page"}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-2 border-t border-border pt-5 lg:mt-12"
          >
            {[
              { href: "#foundation", label: text.foundationLabel },
              { href: "#vision", label: text.visionLabel },
              { href: "#mission", label: text.missionLabel },
              { href: "#gallery", label: text.galleryLabel },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-10 items-center gap-3 text-sm font-medium text-primary hover:text-secondary"
              >
                {item.label}
                <ArrowDown aria-hidden="true" className="size-3.5" />
              </a>
            ))}
          </nav>
        </Container>
      </section>

      <section
        id="foundation"
        aria-labelledby="foundation-title"
        className="scroll-mt-8 border-b border-border py-12 sm:py-16 lg:py-20"
      >
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-widest text-secondary uppercase">
              {text.foundationLabel}
            </p>
            <h2
              id="foundation-title"
              className="mt-4 font-secondary font-normal text-primary"
            >
              {text.foundationTitle}
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-7">
            {text.foundationParagraphs.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-7 text-text-secondary">
                {paragraph}
              </p>
            ))}
            <blockquote className="border-l-2 border-secondary bg-section-bg px-5 py-4 font-secondary text-lg leading-8 text-primary sm:px-6 sm:text-xl">
              <span className="mr-2 text-secondary">“</span>
              {text.foundationBelief}
              <span className="ml-1 text-secondary">”</span>
            </blockquote>
          </div>
        </Container>
      </section>

      <section
        id="vision"
        aria-labelledby="vision-title"
        className="scroll-mt-8 py-12 sm:py-16 lg:py-20"
      >
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-widest text-secondary uppercase">
              {text.visionLabel}
            </p>
            <h2
              id="vision-title"
              className="mt-4 font-secondary font-normal text-primary"
            >
              {text.visionTitle}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-text-secondary">
              {language === "hi" ? site.organisationHi : site.organisation}
            </p>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <p className="text-sm leading-7 text-text-secondary">
              {text.visionText}
            </p>
            <p className="border-t border-border pt-5 text-sm leading-7 text-text-secondary">
              {text.closingText}
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-2 border-t border-border pt-5">
              <Link
                href="/facilities"
                className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-primary hover:text-secondary"
              >
                {text.facilitiesLink}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-primary hover:text-secondary"
              >
                {text.contactLink}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="mission"
        aria-labelledby="mission-title"
        className="scroll-mt-8 border-y border-border bg-section-bg py-12 sm:py-16 lg:py-20"
      >
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-widest text-secondary uppercase">
              {text.missionLabel}
            </p>
            <h2
              id="mission-title"
              className="mt-4 font-secondary font-normal text-primary"
            >
              {text.missionTitle}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-text-secondary">
              {text.missionIntroduction}
            </p>
          </div>

          <ul className="divide-y divide-border border-y border-border lg:col-span-7">
            {missionItems.map((item) => (
              <li
                key={item.en}
                className="flex items-start gap-4 py-5 text-base font-medium leading-7 text-primary"
              >
                <Check
                  aria-hidden="true"
                  className="mt-1 size-5 shrink-0 text-secondary"
                />
                {item[language]}
              </li>
            ))}
          </ul>
          <div className="border-t border-border pt-5 lg:col-span-12 lg:grid lg:grid-cols-12 lg:gap-16">
            <p className="text-xs font-medium tracking-widest text-secondary uppercase lg:col-span-5">
              {text.supportersLabel}
            </p>
            <p className="mt-3 text-sm leading-7 text-text-secondary lg:col-span-7 lg:mt-0">
              {text.supporters}
            </p>
          </div>
        </Container>
      </section>

      <section
        id="campus"
        aria-labelledby="campus-title"
        className="scroll-mt-8 py-12 sm:py-16 lg:py-20"
      >
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-widest text-secondary uppercase">
              {text.campusLabel}
            </p>
            <h2 id="campus-title" className="mt-4 font-secondary font-normal text-primary">
              {text.campusTitle}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-text-secondary">
              {text.campusIntroduction}
            </p>
            <div className="mt-8 border-t border-border pt-5">
              <p className="text-xs font-medium tracking-widest text-secondary uppercase">
                {language === "hi" ? "प्रस्तावित स्थान" : "Proposed location"}
              </p>
              <p className="mt-3 font-secondary text-2xl text-primary">
                {text.campusLocation}
              </p>
              <p className="mt-2 text-sm leading-7 text-text-secondary">
                {text.campusLocationNote}
              </p>
            </div>
          </div>

          <ul className="self-start divide-y divide-border border-y border-border lg:col-span-7">
            {text.campusFeatures.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-4 py-5 text-base font-medium leading-7 text-primary"
              >
                <Check
                  aria-hidden="true"
                  className="mt-1 size-5 shrink-0 text-secondary"
                />
                {feature}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section
        id="gallery"
        aria-labelledby="gallery-title"
        className="scroll-mt-8 py-12 sm:py-16 lg:py-20"
      >
        <Container>
          <div className="mb-8 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-widest text-secondary uppercase">
                {text.galleryLabel}
              </p>
              <h2
                id="gallery-title"
                className="mt-4 font-secondary font-normal text-primary"
              >
                {text.galleryTitle}
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-text-secondary lg:col-span-7">
              {text.galleryIntroduction}
            </p>
          </div>

          <div className="-mx-4 flex snap-x snap-mandatory scroll-pl-4 gap-5 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-10 sm:gap-y-10 sm:overflow-visible sm:px-0 sm:scroll-pl-0 lg:grid-cols-3 lg:gap-x-12 [&::-webkit-scrollbar]:hidden">
            {galleryCategories.map((item, index) => (
              <article
                key={item.title.en}
                className="w-[80%] shrink-0 snap-start border-t border-border pt-8 sm:w-auto sm:shrink lg:pt-10"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span
                    aria-hidden="true"
                    className="text-xs font-medium tracking-widest text-secondary"
                  >
                    0{index + 1}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={item.title[language]}
                  className="group block w-full text-left"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-section-bg">
                    <Image
                      src={item.image}
                      alt={item.title[language]}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 80vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 font-secondary text-2xl leading-snug font-medium text-primary transition-colors group-hover:text-secondary">
                    {item.title[language]}
                  </h3>
                </button>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <Dialog
        open={selectedIndex !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedIndex(null);
        }}
      >
        <DialogContent aria-describedby={undefined} className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-2xl">
          {selectedPhoto && (
            <>
              <DialogTitle className="font-secondary text-xl font-medium text-primary pr-8">
                {selectedPhoto.title[language]}
              </DialogTitle>
              <div className="relative h-[min(20rem,45dvh)] w-full overflow-hidden rounded-lg border border-border bg-section-bg sm:h-[min(28rem,55dvh)]">
                <Image
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title[language]}
                  fill
                  sizes="(min-width: 640px) 640px, 92vw"
                  className="object-contain"
                />
              </div>
              <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={showPrevious}
                  aria-label={language === "hi" ? "पिछली तस्वीर" : "Previous photo"}
                >
                  <ChevronLeft aria-hidden="true" className="size-4" />
                  <span className="hidden sm:inline">{language === "hi" ? "पिछली" : "Previous"}</span>
                </Button>
                <span className="text-center text-xs font-medium tracking-widest text-text-secondary">
                  0{(selectedIndex ?? 0) + 1} / 0{galleryCategories.length}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={showNext}
                  aria-label={language === "hi" ? "अगली तस्वीर" : "Next photo"}
                >
                  <span className="hidden sm:inline">{language === "hi" ? "अगली" : "Next"}</span>
                  <ChevronRight aria-hidden="true" className="size-4" />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
