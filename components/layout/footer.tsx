"use client";

import Link from "next/link";
import { faFacebookF, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import { navigation, site } from "@/lib/site";
import { useLanguage } from "@/components/providers/language-provider";

const footerNavigation = [...navigation, { label: "Members", labelHi: "सदस्य", href: "/members" }];
const socialLinks = [
  { label: "Instagram", href: site.socials.instagram, icon: faInstagram },
  { label: "Facebook", href: site.socials.facebook, icon: faFacebookF },
];

export function Footer({ year }: { year: number }) {
  const { language } = useLanguage();
  const hindi = language === "hi";

  return (
    <footer className="border-t border-border bg-section-bg">
      <Container className="py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 md:gap-x-8 md:gap-y-10 lg:grid-cols-12">
          <div className="col-span-2 min-w-0 md:col-span-3 lg:col-span-4">
            <Logo />
            <div className="mt-4 md:mt-6 md:max-w-72">
              <p className="text-xs font-medium tracking-widest text-text-secondary uppercase">
                {hindi ? "संचालन संस्था" : "Operated by"}
              </p>
              <p className="mt-2 text-sm font-medium text-primary">
                {hindi ? site.organisationHi : site.organisation}
              </p>
            </div>
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-2 md:mt-5 md:gap-x-5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`AWSR on ${social.label} (opens in a new tab)`}
                  className="inline-flex size-11 items-center justify-center text-primary"
                >
                  <FontAwesomeIcon
                    icon={social.icon}
                    aria-hidden="true"
                    className="size-4 shrink-0"
                  />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer navigation" className="col-span-2 md:col-span-1 lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-widest text-primary uppercase">
              {hindi ? "देखें" : "Explore"}
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 md:mt-5 md:block md:space-y-1">
              {footerNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-10 items-center text-sm text-text-secondary transition-colors hover:text-primary"
                  >
                    {hindi ? item.labelHi : item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-1 lg:col-span-3">
            <h2 className="flex items-center gap-2 text-xs font-semibold tracking-widest text-primary uppercase">
              <MapPin aria-hidden="true" className="size-4" />
              {hindi ? "हमारा पता" : "Find us"}
            </h2>
            <address className="mt-3 text-sm leading-6 break-words text-text-secondary not-italic md:mt-5 md:leading-7">
              {hindi ? site.addressHi : site.address}
            </address>
            <p className="mt-2 text-xs leading-5 text-text-secondary md:mt-3">
              {hindi ? site.addressNoteHi : site.addressNote}
            </p>
          </div>

          <div className="col-span-2 md:col-span-1 lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-widest text-primary uppercase">
              {hindi ? "संपर्क करें" : "Get in touch"}
            </h2>
            <div className="mt-2 grid grid-cols-2 gap-x-3 md:mt-5 md:block md:space-y-1">
              {site.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="flex min-h-11 items-center gap-2 text-xs font-medium whitespace-nowrap text-primary hover:underline sm:text-sm md:gap-3"
                >
                  <Phone aria-hidden="true" className="size-3.5 shrink-0 text-text-secondary sm:size-4" />
                  {phone.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>

      <div className="bg-primary [&_a:focus-visible]:outline-white">
        <Container className="flex flex-wrap items-start justify-between gap-x-6 py-3 text-xs text-text-inverse sm:items-center md:gap-y-2 md:py-5">
          <p>© {year} AWSR. {hindi ? "सर्वाधिकार सुरक्षित।" : "All rights reserved."}</p>
          <nav aria-label="Legal navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className="inline-flex min-h-11 items-center hover:underline">
              {hindi ? "गोपनीयता नीति" : "Privacy policy"}
            </Link>
            <Link href="/terms-and-conditions" className="inline-flex min-h-11 items-center hover:underline">
              {hindi ? "नियम और शर्तें" : "Terms & conditions"}
            </Link>
          </nav>
        </Container>
      </div>
    </footer>
  );
}
