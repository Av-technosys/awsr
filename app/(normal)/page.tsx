"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BedDouble, BookOpen, Check, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";
import { copy as aboutCopy, galleryCategories } from "./about/content";
import { copy as contactCopy } from "./contact/content";
import { copy as facilitiesCopy, eligibility, facilities } from "./facilities/content";

const facilityIcons = [ShieldCheck, BookOpen, BedDouble];

export default function Home() {
  const { language } = useLanguage();
  const about = aboutCopy[language];
  const contact = contactCopy[language];
  const residence = facilitiesCopy[language];
  const hindi = language === "hi";
  const diningPhoto = galleryCategories[3];

  return (
    <main lang={language}>
      <section className="border-b border-border bg-section-bg">
        <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20">
          <div className="min-w-0">
            <p className="text-xs font-medium tracking-widest text-secondary uppercase">
              {hindi ? site.organisationHi : site.organisation}
            </p>
            <h1 className="mt-4 font-secondary text-4xl leading-tight font-normal text-primary sm:text-5xl lg:text-6xl">
              {hindi ? site.nameHi : site.name}
            </h1>
            <p className="mt-6 text-sm leading-7 text-text-secondary sm:text-base sm:leading-8">
              {residence.introduction}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/contact" variant="secondary">
                {contact.sendEnquiry}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </ButtonLink>
              <ButtonLink href="/about" variant="outline">{about.title}</ButtonLink>
            </div>
          </div>
          <figure className="min-w-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-surface">
              <Image
                src={diningPhoto.image}
                alt={diningPhoto.title[language]}
                fill
                loading="eager"
                sizes="(min-width: 1280px) 576px, (min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-text-secondary">{diningPhoto.title[language]}</figcaption>
          </figure>
        </Container>
      </section>

      <section aria-labelledby="home-facilities-title" className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 id="home-facilities-title" className="font-secondary font-normal text-primary">{residence.title}</h2>
            <Link href="/facilities" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:text-secondary">
              {about.facilitiesLink}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">
            {facilities.slice(0, 3).map((facility, index) => {
              const Icon = facilityIcons[index];
              return (
                <article key={facility.title.en} className="min-w-0 border-t border-border pt-6 pb-8 lg:pt-8 lg:pb-0">
                  <Icon aria-hidden="true" className="mb-5 size-7 stroke-[1.4] text-primary" />
                  <h3 className="font-secondary text-2xl leading-snug font-medium text-primary">{facility.title[language]}</h3>
                  <p className="mt-4 text-sm leading-7 text-text-secondary">{facility.description[language]}</p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section aria-labelledby="home-eligibility-title" className="border-t border-border bg-section-bg py-12 sm:py-16 lg:py-20">
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-5">
            <p className="text-xs font-medium tracking-widest text-secondary uppercase">{residence.eligibility}</p>
            <h2 id="home-eligibility-title" className="mt-4 font-secondary font-normal text-primary">{residence.eligibilityTitle}</h2>
            <p className="mt-5 text-sm leading-7 text-text-secondary">{residence.eligibilityIntroduction}</p>
            <div className="mt-6 flex flex-col items-start gap-1">
              <Link href="/facilities#pricing" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:text-secondary">
                {residence.pricingTitle}
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
              <Link href="/facilities#weekly-menu" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:text-secondary">
                {residence.menu}
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
            </div>
          </div>
          <ul className="divide-y divide-border border-y border-border lg:col-span-7">
            {eligibility.map((item) => (
              <li key={item.en} className="flex items-start gap-4 py-5 text-base font-medium leading-7 text-primary">
                <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-secondary" />
                {item[language]}
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </main>
  );
}
