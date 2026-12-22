"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BedDouble, BookOpen, ShieldCheck } from "lucide-react";
import { EligibilitySection } from "@/components/eligibility/eligibility-section";
import { FaqSection } from "@/components/faq/faq-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { TrustStrip } from "@/components/home/trust-strip";
import { InstagramSection } from "@/components/home/instagram-section";
import { useLanguage } from "@/components/providers/language-provider";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ImagePreview } from "@/components/ui/image-preview";
import { copy as aboutCopy } from "./about/content";
import { copy as contactCopy } from "./contact/content";
import { copy as facilitiesCopy, facilities } from "./facilities/content";

const facilityIcons = [ShieldCheck, BookOpen, BedDouble];

export default function Home() {
  const { language } = useLanguage();
  const about = aboutCopy[language];
  const contact = contactCopy[language];
  const residence = facilitiesCopy[language];
  const hindi = language === "hi";

  return (
    <main lang={language}>
      <section className="relative isolate -mt-20 overflow-hidden bg-primary sm:-mt-24 lg:-mt-28">
        <Image
          src="/Home/Agarwal Women’s Residency Banner.png"
          alt=""
          fill
          preload
          sizes="100vw"
          className="z-0 object-cover object-bottom-right"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.60)" }}
        />
        <Container className="relative z-20 flex items-center justify-center pt-26 pb-8 sm:min-h-[656px] sm:pt-44 sm:pb-20 lg:min-h-[max(712px,calc(36.364vw+112px))] lg:pt-52 lg:pb-24">
          <div className="mx-auto w-full min-w-0 max-w-5xl text-center">
            <p className="mx-auto max-w-2xl text-xs leading-6 font-medium tracking-widest text-balance text-white/85 uppercase">
              {hindi ? "श्री अग्रसेन प्रोग्रेसिव फाउंडेशन, जयपुर की एक पहल" : "An initiative of Shri Agrasen Progressive Foundation, Jaipur"}
            </p>
            <h1 className="mt-4 font-secondary text-[2rem] leading-tight font-semibold text-balance text-white sm:mt-5 sm:text-h1">
              {hindi ? "जयपुर में महिला छात्राओं के लिए सुरक्षित और पढ़ाई पर केंद्रित आवास" : "A Safe, Study-Focused Home for Women Scholars in Jaipur"}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-pretty text-white/85 sm:mt-6 sm:text-base sm:leading-8">
              {hindi
                ? "आरामदायक कमरे, पौष्टिक भोजन और सुरक्षित, शांत वातावरण, ताकि आप अपनी पढ़ाई और लक्ष्यों पर ध्यान दे सकें।"
                : "Comfortable rooms, wholesome meals, and a secure, quiet environment, so you can focus on your studies and your goals."}
            </p>
            <div className="mx-auto mt-6 flex max-w-sm flex-col justify-center gap-2 sm:mt-8 sm:max-w-none sm:gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <ButtonLink href="/contact" variant="secondary" size="lg" className="sm:min-w-44">
                {contact.sendEnquiry}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </ButtonLink>
              <ButtonLink href="/about" variant="outline-inverse" size="lg" className="sm:min-w-44">{about.title}</ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <TrustStrip />

      <section aria-labelledby="home-facilities-title" className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="mb-8 flex flex-col items-center gap-3 text-center lg:mb-10">
            <h2 id="home-facilities-title" className="font-secondary font-normal text-primary">{residence.title}</h2>
            <Link href="/facilities" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:text-secondary">
              {about.facilitiesLink}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="mx-auto grid max-w-xl gap-8 md:max-w-none md:grid-cols-3 lg:gap-10">
            {facilities.slice(0, 3).map((facility, index) => {
              const Icon = facilityIcons[index];
              return (
                <article key={facility.title.en} className="min-w-0 text-center">
                  <ImagePreview
                    src={facility.image}
                    alt={facility.title[language]}
                    sizes="(min-width: 1280px) 379px, (min-width: 768px) 33vw, (min-width: 640px) 576px, calc(100vw - 2rem)"
                    className="mb-5 aspect-[4/3] rounded-lg border border-border bg-section-bg"
                  />
                  <div className="mb-4 flex items-center justify-center gap-3">
                    <Icon aria-hidden="true" className="size-7 stroke-[1.4] text-primary" />
                    <span aria-hidden="true" className="text-xs tracking-widest text-secondary">0{index + 1}</span>
                  </div>
                  <h3 className="font-secondary text-2xl leading-snug font-medium text-primary">{facility.title[language]}</h3>
                  <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-text-secondary">{facility.description[language]}</p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <EligibilitySection />

      <TestimonialsSection />

      <InstagramSection />

      <FaqSection />
    </main>
  );
}
