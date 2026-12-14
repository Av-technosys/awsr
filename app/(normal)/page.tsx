"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BedDouble,
  BookOpen,
  Check,
  HeartHandshake,
  ShieldCheck,
  Utensils,
  WashingMachine,
} from "lucide-react";
import { FaqSection } from "@/components/faq/faq-section";
import { InstagramReels } from "@/components/home/instagram-reels";
import { TrustStrip } from "@/components/home/trust-strip";
import { useLanguage } from "@/components/providers/language-provider";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";
import { copy as aboutCopy, galleryCategories } from "./about/content";
import { copy as contactCopy } from "./contact/content";
import { copy as facilitiesCopy, eligibility, facilities } from "./facilities/content";

const facilityIcons = [
  ShieldCheck,
  BookOpen,
  BedDouble,
  Utensils,
  WashingMachine,
  HeartHandshake,
];

const testimonials = [
  {
    name: { en: "Riya Jain", hi: "रिया जैन" },
    role: { en: "RAS preparation", hi: "आरएएस की तैयारी" },
    quote: {
      en: "When I came to Jaipur for my preparation, my family's biggest worry was safety. Here, CCTV cameras, controlled entry, and women wardens make us feel secure. The environment is calm and peaceful, so I can focus fully on my studies.",
      hi: "जब मैं तैयारी के लिए जयपुर आई, तो मेरे परिवार की सबसे बड़ी चिंता सुरक्षा थी। यहाँ सीसीटीवी कैमरे, नियंत्रित प्रवेश और महिला वार्डन हमें सुरक्षित महसूस कराते हैं। वातावरण शांत है, इसलिए मैं अपनी पढ़ाई पर पूरा ध्यान दे पाती हूँ।",
    },
  },
  {
    name: { en: "Priya Agarwal", hi: "प्रिया अग्रवाल" },
    role: { en: "CA student", hi: "सीए की छात्रा" },
    quote: {
      en: "My AC room is comfortable, and the bed, bedding, and cupboard are always clean. After a long day of studying, I get a good night's sleep, which really helps during exam time. The quiet atmosphere and Wi-Fi make it easy to stay consistent.",
      hi: "मेरा एसी कमरा आरामदायक है, और बिस्तर, बिस्तर का सामान और अलमारी हमेशा साफ रहते हैं। लंबे दिन की पढ़ाई के बाद मुझे अच्छी नींद आती है, जिससे परीक्षा के समय बहुत मदद मिलती है। शांत वातावरण और वाई-फाई से नियमित पढ़ाई करना आसान हो जाता है।",
    },
  },
  {
    name: { en: "Ananya Gupta", hi: "अनन्या गुप्ता" },
    role: { en: "JEE aspirant", hi: "जेईई की अभ्यर्थी" },
    quote: {
      en: "The food here is fresh, tasty, and just like home, and the dining area is neat and clean. The warden is caring and always ready to help. It's a safe, peaceful place where I can study without any tension.",
      hi: "यहाँ का खाना ताज़ा, स्वादिष्ट और बिल्कुल घर जैसा है, और भोजन कक्ष साफ-सुथरा रहता है। वार्डन देखभाल करती हैं और हमेशा मदद के लिए तैयार रहती हैं। यह सुरक्षित और शांत जगह है, जहाँ मैं बिना किसी चिंता के पढ़ सकती हूँ।",
    },
  },
];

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
        <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20">
          <div className="min-w-0 lg:col-span-7">
            <p className="text-xs font-medium tracking-widest text-secondary uppercase">
              {hindi ? "श्री अग्रसेन प्रोग्रेसिव फाउंडेशन, जयपुर की एक पहल" : "An initiative of Shri Agrasen Progressive Foundation, Jaipur"}
            </p>
            <h1 className="mt-4 font-secondary font-normal text-primary">
              {hindi ? "जयपुर में महिला छात्राओं के लिए सुरक्षित और पढ़ाई पर केंद्रित आवास" : "A Safe, Study-Focused Home for Women Scholars in Jaipur"}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-text-secondary">
              {hindi
                ? "आरामदायक कमरे, पौष्टिक भोजन और सुरक्षित, शांत वातावरण, ताकि आप अपनी पढ़ाई और लक्ष्यों पर ध्यान दे सकें।"
                : "Comfortable rooms, wholesome meals, and a secure, quiet environment, so you can focus on your studies and your goals."}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/contact" variant="secondary">
                {contact.sendEnquiry}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </ButtonLink>
              <ButtonLink href="/about" variant="outline">{about.title}</ButtonLink>
            </div>
          </div>
          <figure className="min-w-0 lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-surface">
              <Image
                src={diningPhoto.image}
                alt={diningPhoto.title[language]}
                fill
                loading="eager"
                sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-text-secondary">{diningPhoto.title[language]}</figcaption>
          </figure>
        </Container>
      </section>

      <TrustStrip />

      <section aria-labelledby="home-initiative-title" className="bg-section-bg py-12 sm:py-16 lg:py-20">
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-5">
            <p className="text-xs font-medium tracking-widest text-secondary uppercase">
              {hindi ? site.organisationHi : site.organisation}
            </p>
            <h2 id="home-initiative-title" className="mt-4 font-secondary font-normal text-primary">
              {about.visionTitle}
            </h2>
            <div className="mt-6 flex flex-wrap gap-x-7 gap-y-1 border-t border-border pt-4">
              <Link href="/about" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:text-secondary">
                {about.title}
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
              <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:text-secondary">
                {about.contactLink}
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
            </div>
          </div>
          <div className="space-y-6 lg:col-span-7">
            <p className="text-base leading-8 text-text-secondary sm:text-lg">
              {about.introduction}
            </p>
            <p className="border-t border-border pt-6 font-secondary text-lg leading-8 text-primary sm:text-xl">
              {about.visionText}
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="home-facilities-title" className="border-t border-border bg-background py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="mb-8 flex flex-col gap-4 pb-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="home-facilities-title" className="font-secondary font-normal text-primary">{residence.title}</h2>
            <Link href="/facilities" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:text-secondary">
              {about.facilitiesLink}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">
            {facilities.map((facility, index) => {
              const Icon = facilityIcons[index];
              return (
                <article key={facility.title.en} className="min-w-0 border-t border-border py-8 lg:py-10">
                  <div className="mb-6 flex items-center justify-between">
                    <Icon aria-hidden="true" className="size-7 stroke-[1.4] text-primary" />
                    <span aria-hidden="true" className="text-xs font-medium tracking-widest text-secondary">0{index + 1}</span>
                  </div>
                  <h3 className="font-secondary text-2xl leading-snug font-medium text-primary">{facility.title[language]}</h3>
                  <p className="mt-4 text-sm leading-7 text-text-secondary">{facility.description[language]}</p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section aria-labelledby="home-eligibility-title" className="border-t border-border bg-section-bg py-12 sm:py-16 lg:py-20">
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-5">
            <p className="text-xs font-medium tracking-widest text-secondary uppercase">{residence.eligibility}</p>
            <h2 id="home-eligibility-title" className="mt-4 font-secondary font-normal text-primary">{residence.eligibilityTitle}</h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-text-secondary">{residence.eligibilityIntroduction}</p>
            <div className="mt-6 flex flex-wrap gap-x-7 gap-y-1 border-t border-border pt-4">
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
              <li key={item.en} className="flex items-start gap-4 py-5 text-base leading-7 text-primary">
                <Check aria-hidden="true" className="mt-1 size-5 shrink-0 stroke-[1.7] text-secondary" />
                {item[language]}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="home-testimonials-title" className="border-t border-border bg-background py-12 sm:py-16 lg:py-20">
        <Container>
          <h2 id="home-testimonials-title" className="font-secondary font-normal text-primary">
            {hindi ? "छात्राओं के अनुभव" : "Testimonials"}
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3 lg:gap-6">
            {testimonials.map((testimonial) => (
              <figure key={testimonial.name.en} className="flex h-full flex-col rounded-xl border border-border bg-surface p-6 sm:p-8">
                <span aria-hidden="true" className="font-secondary text-5xl leading-none text-secondary">“</span>
                <blockquote className="mt-3 flex-1 text-sm leading-7 text-primary sm:text-base sm:leading-8">
                  {testimonial.quote[language]}
                </blockquote>
                <figcaption className="mt-8 border-t border-border pt-5">
                  <span className="block font-semibold text-primary">{testimonial.name[language]}</span>
                  <span className="mt-1 block text-sm text-text-secondary">{testimonial.role[language]}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <InstagramReels />

      <FaqSection />
    </main>
  );
}
