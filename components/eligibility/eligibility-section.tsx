"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { copy, eligibility } from "@/app/(normal)/facilities/content";
import { useLanguage } from "@/components/providers/language-provider";
import { Container } from "@/components/ui/container";

export function EligibilitySection() {
  const { language } = useLanguage();
  const residence = copy[language];

  return (
    <section id="eligibility" aria-labelledby="eligibility-title" className="relative isolate scroll-mt-8 overflow-hidden bg-primary py-12 sm:py-16 lg:py-20">
      <Image
        src="/Home/eligiblestudents.png"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/45" />
      <Container className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14">
        <div className="min-w-0 lg:col-span-5">
          <p className="flex items-center gap-3 text-xs font-medium tracking-widest text-white/85 uppercase">
            <span aria-hidden="true" className="h-0.5 w-8 bg-secondary" />
            {residence.eligibility}
          </p>
          <h2 id="eligibility-title" className="mt-4 font-secondary font-normal text-white">{residence.eligibilityTitle}</h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/80">{residence.eligibilityIntroduction}</p>
          <div className="mt-6 flex w-fit max-w-full flex-wrap gap-x-7 gap-y-1 border-t border-white/15 pt-4">
            <Link href="/facilities#pricing" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white hover:text-white/75">
              {residence.pricingTitle}
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-secondary" />
            </Link>
            <Link href="/facilities#weekly-menu" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white hover:text-white/75">
              {residence.menu}
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-secondary" />
            </Link>
          </div>
        </div>
        <ul className="grid w-full gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-7 lg:gap-x-10">
          {eligibility.map((item, index) => (
            <li key={item.en} className="flex min-w-0 items-start gap-3 border-t border-white/15 pt-4 last:sm:col-span-2">
              <span aria-hidden="true" className="pt-1 text-xs font-semibold text-secondary tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h3 className="font-primary text-base leading-6 font-semibold text-white">{item.title[language]}</h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-white/70">{item[language]}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
