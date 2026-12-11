"use client";

import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";
import { copy, sections } from "./content";

export default function TermsAndConditions() {
  const { language } = useLanguage();
  const text = copy[language];
  const hindi = language === "hi";

  return (
    <main lang={language} className="flex-1">
      <section className="border-b border-border bg-section-bg">
        <Container className="pt-8 pb-10 sm:pt-10 sm:pb-12">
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

          <div className="mt-8 lg:mt-10">
            <p className="text-xs font-medium tracking-widest text-secondary uppercase">
              {hindi ? site.nameHi : site.name}
            </p>
            <h1 className="mt-3 font-secondary font-normal text-primary">
              {text.title}
            </h1>
          </div>
        </Container>
      </section>

      <section aria-label={text.title} className="py-10 sm:py-14 lg:py-16">
        <Container>
          <div className="divide-y divide-border">
            {sections.map((section, index) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-8 grid gap-4 py-8 first:pt-0 last:pb-0 lg:grid-cols-12 lg:items-baseline lg:gap-12 lg:py-10"
              >
                <div className="flex min-w-0 items-baseline gap-3 sm:gap-4 lg:col-span-5">
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-xs font-medium tracking-widest text-secondary"
                  >
                    0{index + 1}
                  </span>
                  <h2 className="font-secondary text-xl leading-snug font-medium text-primary sm:text-2xl">
                    {section.title[language]}
                  </h2>
                </div>

                <p className="min-w-0 text-base leading-7 break-words text-text-secondary lg:col-span-7">
                  {section.summary[language]}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
