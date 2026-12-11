"use client";

import Image from "next/image";
import Link from "next/link";
import { Building2, MapPin, UserRound } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";
import { copy, members } from "./content";

export default function Members() {
  const { language } = useLanguage();
  const text = copy[language];
  const hindi = language === "hi";

  return (
    <main lang={language}>
      <section className="border-b border-border bg-section-bg">
        <Container className="pt-8 pb-10 sm:pt-10 sm:pb-14 lg:pb-16">
          <nav aria-label={hindi ? "ब्रेडक्रंब" : "Breadcrumb"} className="flex items-center gap-3 text-xs text-text-secondary">
            <Link href="/" className="hover:text-primary">{text.home}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-primary">{text.title}</span>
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
              {hindi ? site.organisationHi : site.organisation}
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="trustees-title" className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="mb-8 flex items-baseline justify-between gap-4">
            <h2 id="trustees-title" className="font-secondary font-normal text-primary">{text.trustees}</h2>
            <span className="text-sm text-text-secondary">{members.length}</span>
          </div>
          <ol className="grid gap-x-10 md:grid-cols-2 lg:gap-x-12 xl:grid-cols-3">
            {members.map((member, index) => (
              <li key={member.name.en} className="min-w-0 border-t border-border py-6 sm:py-8 lg:py-10">
                <article aria-labelledby={`member-${index + 1}`}>
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-section-bg sm:size-24">
                      {member.photo ? (
                        <Image
                          src={member.photo}
                          alt={member.name[language]}
                          fill
                          sizes="(min-width: 640px) 96px, 64px"
                          className="object-cover"
                        />
                      ) : (
                        <UserRound aria-hidden="true" className="size-9 stroke-[1.3] text-text-secondary sm:size-10" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="mb-2 text-xs font-medium tracking-widest text-secondary">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 id={`member-${index + 1}`} className="font-secondary text-xl leading-snug font-medium text-primary sm:text-2xl">
                        {member.name[language]}
                      </h3>
                    </div>
                  </div>
                  <dl className="mt-5 space-y-3 text-sm leading-6 sm:mt-6 sm:space-y-4 sm:leading-7">
                    <div>
                      <dt className="flex items-center gap-2 text-xs text-text-secondary">
                        <Building2 aria-hidden="true" className="size-3.5 shrink-0" />
                        {text.business}
                      </dt>
                      <dd className="mt-1 break-words text-primary">{member.business[language]}</dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-2 text-xs text-text-secondary">
                        <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
                        {text.residence}
                      </dt>
                      <dd className="mt-1 break-words text-text-secondary">{member.residence[language]}</dd>
                    </div>
                  </dl>
                </article>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </main>
  );
}
