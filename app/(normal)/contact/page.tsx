"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight, Building2, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { useLanguage } from "@/components/providers/language-provider";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";
import { copy, directionsHref, embedMapSrc } from "./content";

export default function Contact() {
  const { language } = useLanguage();
  const text = copy[language];
  const hindi = language === "hi";

  return (
    <main lang={language} className="flex-1">
      <section className="border-b border-border bg-section-bg">
        <Container className="pt-8 pb-10 sm:pt-10 sm:pb-14 lg:pb-16">
          <nav
            aria-label={hindi ? "ब्रेडक्रंब" : "Breadcrumb"}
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

          <div className="mt-10 grid gap-7 lg:mt-16 lg:grid-cols-2 lg:items-end lg:gap-16">
            <div>
              <p className="text-xs font-medium tracking-widest text-secondary uppercase">
                {hindi ? site.nameHi : site.name}
              </p>
              <h1 className="mt-4 font-secondary text-5xl leading-tight font-normal text-primary sm:text-7xl lg:text-8xl">
                {text.title}
              </h1>
            </div>
            <p className="max-w-xl text-base leading-8 text-text-secondary sm:text-lg">
              {text.introduction}
            </p>
          </div>

          <nav
            aria-label={hindi ? "त्वरित कार्य" : "Quick actions"}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-2 border-t border-border pt-5 lg:mt-12"
          >
            <a
              href={site.phones[0].href}
              className="inline-flex min-h-10 items-center gap-3 text-sm font-medium text-primary hover:text-secondary"
            >
              {text.callNow}
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
            <a
              href="#enquiry-form"
              className="inline-flex min-h-10 items-center gap-3 text-sm font-medium text-primary hover:text-secondary"
            >
              {text.sendEnquiry}
              <ArrowDown aria-hidden="true" className="size-3.5" />
            </a>
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-3 text-sm font-medium text-primary hover:text-secondary"
            >
              {text.getDirections}
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          </nav>
        </Container>
      </section>

      <section
        aria-label={hindi ? "कार्यालय विवरण" : "Office details"}
        className="py-8 sm:py-12 md:py-16"
      >
        <Container>
          <div className="grid divide-y divide-border md:grid-cols-3 md:gap-x-10 md:divide-y-0 md:text-center lg:gap-x-12">
            <article className="grid grid-cols-[8.5rem_minmax(0,1fr)] items-center gap-4 py-5 md:flex md:flex-col md:items-center md:gap-0 md:py-6">
              <div className="flex items-center gap-2.5 md:contents">
                <MapPin
                  aria-hidden="true"
                  className="size-5 shrink-0 stroke-[1.4] text-primary md:mb-5 md:size-6"
                />
                <h2 className="font-secondary text-base leading-snug font-medium text-primary md:text-2xl">
                  {text.addressTitle}
                </h2>
              </div>
              <address className="text-sm leading-6 text-text-secondary not-italic md:mt-4 md:max-w-xs md:leading-7">
                {hindi ? site.addressHi : site.address}
              </address>
            </article>

            <article className="grid grid-cols-[8.5rem_minmax(0,1fr)] items-center gap-4 py-5 md:flex md:flex-col md:items-center md:gap-0 md:py-6">
              <div className="flex items-center gap-2.5 md:contents">
                <Phone
                  aria-hidden="true"
                  className="size-5 shrink-0 stroke-[1.4] text-primary md:mb-5 md:size-6"
                />
                <h2 className="font-secondary text-base leading-snug font-medium text-primary md:text-2xl">
                  {text.phoneTitle}
                </h2>
              </div>
              <div className="flex flex-col items-start gap-1.5 md:mt-4 md:items-center md:gap-2">
                {site.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="text-sm font-medium text-primary transition-colors hover:text-secondary hover:underline md:text-base"
                  >
                    {phone.label}
                  </a>
                ))}
              </div>
            </article>

            <article className="grid grid-cols-[8.5rem_minmax(0,1fr)] items-center gap-4 py-5 md:flex md:flex-col md:items-center md:gap-0 md:py-6">
              <div className="flex items-center gap-2.5 md:contents">
                <Building2
                  aria-hidden="true"
                  className="size-5 shrink-0 stroke-[1.4] text-primary md:mb-5 md:size-6"
                />
                <h2 className="font-secondary text-base leading-snug font-medium text-primary md:text-2xl">
                  {text.organisationTitle}
                </h2>
              </div>
              <p className="text-sm leading-6 text-text-secondary md:mt-4 md:max-w-xs md:leading-7">
                {hindi ? site.organisationHi : site.organisation}
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section className="border-t border-border bg-section-bg py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col">
              <p className="text-xs font-medium tracking-widest text-secondary uppercase">
                {text.locationLabel}
              </p>
              <h2 className="mt-3 font-secondary text-3xl font-normal text-primary sm:text-4xl">
                {text.locationTitle}
              </h2>
              <div className="mt-6 flex flex-1 overflow-hidden rounded-xl border border-border bg-surface">
                <iframe
                  title={hindi ? site.nameHi : site.name}
                  src={embedMapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="min-h-80 w-full flex-1 border-0 lg:min-h-[540px]"
                  allowFullScreen
                />
              </div>
            </div>

            <div id="enquiry-form" className="scroll-mt-8 flex flex-col">
              <p className="text-xs font-medium tracking-widest text-secondary uppercase">
                {text.enquiryLabel}
              </p>
              <h2 className="mt-3 font-secondary text-3xl font-normal text-primary sm:text-4xl">
                {text.enquiryTitle}
              </h2>
              <div className="mt-6 flex-1 rounded-xl border border-border bg-surface p-6 sm:p-8">
                <EnquiryForm />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
