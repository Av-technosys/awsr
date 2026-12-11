"use client";

import Link from "next/link";
import {
  ArrowDown,
  BedDouble,
  BookOpen,
  HeartHandshake,
  Check,
  Moon,
  ShieldCheck,
  Sun,
  Sunrise,
  Sunset,
  Utensils,
  WashingMachine,
} from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";
import { copy, eligibility, facilities, mealTimes, pricingNotes, roomPricing, weeklyMenu } from "./content";

const facilityIcons = [ShieldCheck, BookOpen, BedDouble, Utensils, WashingMachine, HeartHandshake];
const mealIcons = [Sunrise, Sun, Sunset, Moon];

function formatPrice(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function Facilities() {
  const { language } = useLanguage();
  const text = copy[language];

  return (
    <main lang={language}>
      <section className="border-b border-border bg-section-bg">
        <Container className="pt-8 pb-10 sm:pt-10 sm:pb-14 lg:pb-16">
          <nav aria-label={language === "hi" ? "ब्रेडक्रंब" : "Breadcrumb"} className="flex items-center gap-3 text-xs text-text-secondary">
            <Link href="/" className="hover:text-primary">{text.home}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-primary">{text.title}</span>
          </nav>
          <div className="mt-10 grid gap-7 lg:mt-16 lg:grid-cols-2 lg:items-end lg:gap-16">
            <div>
              <p className="text-xs font-medium tracking-widest text-secondary uppercase">
                {language === "hi" ? site.nameHi : site.name}
              </p>
              <h1 className="mt-4 font-secondary text-5xl leading-tight font-normal text-primary sm:text-7xl lg:text-8xl">
                {text.title}
              </h1>
            </div>
            <p className="max-w-xl text-base leading-8 text-text-secondary sm:text-lg">
              {text.introduction}
            </p>
          </div>
          <nav aria-label={language === "hi" ? "इस पृष्ठ पर" : "On this page"} className="mt-10 flex flex-wrap gap-x-8 gap-y-2 border-t border-border pt-5 lg:mt-12">
            {[
              { href: "#residential-facilities", label: text.title },
              { href: "#eligibility", label: text.eligibility },
              { href: "#pricing", label: text.pricing },
              { href: "#weekly-menu", label: text.menu },
              { href: "#meal-timings", label: text.meals },
            ].map((item) => (
              <a key={item.href} href={item.href} className="inline-flex min-h-10 items-center gap-3 text-sm font-medium text-primary hover:text-secondary">
                {item.label}
                <ArrowDown aria-hidden="true" className="size-3.5" />
              </a>
            ))}
          </nav>
        </Container>
      </section>

      <section id="residential-facilities" aria-label={text.title} className="scroll-mt-8 py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">
            {facilities.map((facility, index) => {
              const Icon = facilityIcons[index];
              return (
                <article key={facility.title.en} className="border-t border-border py-8 lg:py-10">
                  <div className="mb-6 flex items-center justify-between">
                    <Icon aria-hidden="true" className="size-7 stroke-[1.4] text-primary" />
                    <span aria-hidden="true" className="text-xs font-medium tracking-widest text-secondary">0{index + 1}</span>
                  </div>
                  <h2 className="font-secondary text-2xl leading-snug font-medium text-primary">
                    {facility.title[language]}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-text-secondary">
                    {facility.description[language]}
                  </p>
                </article>
              );
            })}
          </div>
          <p className="max-w-4xl border-t border-border pt-5 text-xs leading-6 text-text-secondary">
            {text.facilitiesNote}
          </p>
        </Container>
      </section>

      <section id="eligibility" aria-labelledby="eligibility-title" className="scroll-mt-8 border-y border-border bg-section-bg py-12 sm:py-16 lg:py-20">
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-widest text-secondary uppercase">{text.eligibility}</p>
            <h2 id="eligibility-title" className="mt-4 font-secondary font-normal text-primary">
              {text.eligibilityTitle}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-text-secondary">
              {text.eligibilityIntroduction}
            </p>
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

      <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-8 pt-12 sm:pt-16 lg:pt-20">
        <Container>
          <div className="mb-8">
            <h2 id="pricing-title" className="font-secondary font-normal text-primary">{text.pricingTitle}</h2>
            <p className="mt-4 text-sm text-text-secondary">{text.pricingPerPerson}</p>
          </div>

          <div className="hidden overflow-hidden rounded-xl border border-border lg:block">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">{text.pricingTitle}</caption>
              <thead className="bg-primary text-white">
                <tr>
                  <th scope="col" className="px-5 py-5 font-medium">{text.roomType}</th>
                  <th scope="col" className="px-5 py-5 font-medium">{text.accommodation}</th>
                  <th scope="col" className="px-5 py-5 font-medium">{text.roomFee}</th>
                  <th scope="col" className="px-5 py-5 font-medium">{text.maintenance}</th>
                  <th scope="col" className="px-5 py-5 font-medium">{text.monthlyTotal}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {roomPricing.map((room) => (
                  <tr key={room.roomType.en}>
                    <th scope="row" className="px-5 py-6 font-medium text-primary">{room.roomType[language]}</th>
                    <td className="px-5 py-6 text-text-secondary">{room.accommodation[language]}</td>
                    <td className="px-5 py-6 whitespace-nowrap text-text-secondary tabular-nums">{formatPrice(room.roomFee)}</td>
                    <td className="px-5 py-6 whitespace-nowrap text-text-secondary tabular-nums">{formatPrice(room.maintenance)}</td>
                    <td className="bg-primary-light px-5 py-6 text-lg font-semibold whitespace-nowrap text-primary tabular-nums">{formatPrice(room.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
            {roomPricing.map((room, index) => (
              <article key={room.roomType.en} aria-labelledby={`room-${index}`} className="overflow-hidden rounded-xl border border-border">
                <div className="bg-primary-light px-5 py-4">
                  <h3 id={`room-${index}`} className="text-lg font-semibold text-primary">{room.roomType[language]}</h3>
                  <p className="mt-1 text-sm text-text-secondary">{room.accommodation[language]}</p>
                </div>
                <dl className="space-y-3 p-5 text-sm">
                  <div className="flex items-start justify-between gap-3 sm:gap-4">
                    <dt className="text-text-secondary">{text.roomFee}</dt>
                    <dd className="whitespace-nowrap text-primary tabular-nums">{formatPrice(room.roomFee)}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-3 sm:gap-4">
                    <dt className="text-text-secondary">{text.maintenance}</dt>
                    <dd className="whitespace-nowrap text-primary tabular-nums">{formatPrice(room.maintenance)}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-3 sm:gap-4 border-t border-border pt-4 font-semibold text-primary">
                    <dt>{text.monthlyTotal}</dt>
                    <dd className="text-lg whitespace-nowrap tabular-nums sm:text-xl">{formatPrice(room.total)}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-semibold text-primary">{text.pricingInfo}</h3>
            <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-6 text-text-secondary">
              {pricingNotes.map((note) => <li key={note.en}>{note[language]}</li>)}
            </ul>
          </div>
        </Container>
      </section>

      <section id="weekly-menu" aria-labelledby="weekly-menu-title" className="scroll-mt-8 pt-12 pb-6 sm:pt-16 sm:pb-8 lg:pt-20">
        <Container>
          <div className="mb-8 max-w-2xl">
            <h2 id="weekly-menu-title" className="font-secondary font-normal text-primary">{text.menu}</h2>
            <p className="mt-4 text-sm leading-7 text-text-secondary">{text.menuIntroduction}</p>
          </div>

          <div className="hidden overflow-hidden rounded-xl border border-border lg:block">
            <table className="w-full table-fixed text-left text-sm">
              <caption className="sr-only">{text.menu}</caption>
              <thead className="bg-primary text-white">
                <tr>
                  <th scope="col" className="w-36 px-5 py-5 font-medium">{text.day}</th>
                  {mealTimes.map((meal) => (
                    <th key={meal.key} scope="col" className="px-5 py-5 font-medium">{meal.label[language]}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {weeklyMenu.map((day) => (
                  <tr key={day.day.en} className="even:bg-surface-alt">
                    <th scope="row" className="px-5 py-6 align-top font-semibold text-primary">{day.day[language]}</th>
                    {mealTimes.map((meal) => (
                      <td key={meal.key} className="px-5 py-6 align-top leading-7 break-words text-text-secondary">
                        {day[meal.key][language]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid items-start gap-4 sm:grid-cols-2 lg:hidden">
            {weeklyMenu.map((day) => (
              <article key={day.day.en} aria-labelledby={`menu-${day.day.en}`} className="overflow-hidden rounded-xl border border-border">
                <h3 id={`menu-${day.day.en}`} className="bg-primary-light px-4 py-3 text-base font-semibold text-primary">
                  {day.day[language]}
                </h3>
                <dl className="divide-y divide-border px-4">
                  {mealTimes.map((meal) => (
                    <div key={meal.key} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 py-3 sm:grid-cols-[5.5rem_minmax(0,1fr)]">
                      <dt className="max-w-16 text-xs leading-6 font-medium text-primary">{meal.label[language]}</dt>
                      <dd className="text-sm leading-6 break-words text-text-secondary">{day[meal.key][language]}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>

          <p className="mt-4 text-xs leading-6 text-text-secondary">{text.menuNote}</p>
        </Container>
      </section>

      <section id="meal-timings" aria-labelledby="meal-timings-title" className="scroll-mt-8 bg-background pt-4 pb-10 sm:pt-6 sm:pb-12">
        <Container>
          <h2 id="meal-timings-title" className="font-secondary font-normal text-primary">
            {text.meals}
          </h2>
          <dl className="mt-5 grid gap-x-8 sm:mt-8 sm:grid-cols-2 sm:gap-y-6 lg:grid-cols-4">
            {mealTimes.map((meal, index) => {
              const Icon = mealIcons[index];
              return (
                <div key={meal.key} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 border-t border-border py-4 sm:block sm:pt-5 sm:pb-0">
                  <dt className="flex min-w-0 items-center gap-2 text-sm font-medium text-primary sm:gap-3">
                    <Icon aria-hidden="true" className="size-4 shrink-0 text-secondary sm:size-5" />
                    {meal.label[language]}
                  </dt>
                  <dd className="text-right text-sm font-semibold whitespace-nowrap text-primary tabular-nums sm:mt-3 sm:text-left sm:text-base">{meal.time[language]}</dd>
                </div>
              );
            })}
          </dl>

        </Container>
      </section>
    </main>
  );
}
