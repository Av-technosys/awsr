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
      <Container className="py-12 sm:py-16">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-12">
          <div className="min-w-0 sm:col-span-2 md:col-span-3 lg:col-span-4">
            <Logo />
            <div className="mt-6 max-w-72">
              <p className="text-xs font-medium tracking-widest text-text-secondary uppercase">
                {hindi ? "संचालन संस्था" : "Operated by"}
              </p>
              <p className="mt-2 text-sm font-medium text-primary">
                {hindi ? site.organisationHi : site.organisation}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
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

          <nav aria-label="Footer navigation" className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-widest text-primary uppercase">
              {hindi ? "देखें" : "Explore"}
            </h2>
            <ul className="mt-5 space-y-1">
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

          <div className="lg:col-span-3">
            <h2 className="flex items-center gap-2 text-xs font-semibold tracking-widest text-primary uppercase">
              <MapPin aria-hidden="true" className="size-4" />
              {hindi ? "हमारा पता" : "Find us"}
            </h2>
            <address className="mt-5 text-sm leading-7 break-words text-text-secondary not-italic">
              {hindi ? site.addressHi : site.address}
            </address>
            <p className="mt-3 text-xs leading-5 text-text-secondary">
              {hindi ? site.addressNoteHi : site.addressNote}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-widest text-primary uppercase">
              {hindi ? "संपर्क करें" : "Get in touch"}
            </h2>
            <div className="mt-5 space-y-1">
              {site.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="flex min-h-11 items-center gap-3 text-sm font-medium whitespace-nowrap text-primary hover:underline"
                >
                  <Phone aria-hidden="true" className="size-4 shrink-0 text-text-secondary" />
                  {phone.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-border bg-background">
        <Container className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2 py-5 text-xs text-text-secondary sm:items-center">
          <p>© {year} AWSR. {hindi ? "सर्वाधिकार सुरक्षित।" : "All rights reserved."}</p>
          <nav aria-label="Legal navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className="inline-flex min-h-11 items-center hover:text-primary hover:underline">
              {hindi ? "गोपनीयता नीति" : "Privacy policy"}
            </Link>
            <Link href="/terms-and-conditions" className="inline-flex min-h-11 items-center hover:text-primary hover:underline">
              {hindi ? "नियम और शर्तें" : "Terms & conditions"}
            </Link>
          </nav>
        </Container>
      </div>
    </footer>
  );
}
