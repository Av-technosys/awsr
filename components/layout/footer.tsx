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
    <footer className="bg-primary-active text-white [&_a:focus-visible]:outline-white">
      <Container className="py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 md:gap-x-8 md:gap-y-10 lg:grid-cols-12">
          <div className="col-span-2 min-w-0 md:col-span-3 lg:col-span-4">
            <Logo inverse className="[&>span:first-child]:rounded-sm [&>span:first-child]:bg-white" />
            <div className="mt-4 md:mt-6 md:max-w-72">
              <p className="text-xs font-medium tracking-widest text-white/65 uppercase">
                {hindi ? "संचालन संस्था" : "Operated by"}
              </p>
              <p className="mt-2 text-sm font-medium text-white">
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
                  className="inline-flex size-11 items-center justify-center text-white/75 transition-colors hover:text-white"
                >
                  <FontAwesomeIcon
                    icon={social.icon}
                    aria-hidden="true"
                    className="size-4 shrink-0"
                  />
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-white/65 md:mt-5">
              © {year} AWSR. {hindi ? "सर्वाधिकार सुरक्षित।" : "All rights reserved."}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="col-span-2 md:col-span-1 lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-widest text-white uppercase">
              {hindi ? "देखें" : "Explore"}
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 md:mt-5 md:block md:space-y-1">
              {footerNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-10 items-center text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {hindi ? item.labelHi : item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-1 lg:col-span-3">
            <h2 className="flex items-center gap-2 text-xs font-semibold tracking-widest text-white uppercase">
              <MapPin aria-hidden="true" className="size-4" />
              {hindi ? "हमारा पता" : "Find us"}
            </h2>
            <address className="mt-3 text-sm leading-6 break-words text-white/65 not-italic md:mt-5 md:leading-7">
              {hindi ? site.addressHi : site.address}
            </address>
          </div>

          <div className="col-span-2 md:col-span-1 lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-widest text-white uppercase">
              {hindi ? "संपर्क करें" : "Get in touch"}
            </h2>
            <div className="mt-2 grid grid-cols-1 gap-x-3 min-[360px]:grid-cols-2 md:mt-5 md:block md:space-y-1">
              {site.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="flex min-h-11 items-center gap-2 text-xs font-medium whitespace-nowrap text-white hover:underline sm:text-sm md:gap-3"
                >
                  <Phone aria-hidden="true" className="size-3.5 shrink-0 text-white/65 sm:size-4" />
                  {phone.label}
                </a>
              ))}
            </div>
            <nav aria-label="Legal navigation" className="mt-6">
              <h2 className="text-xs font-semibold tracking-widest text-white uppercase">
                {hindi ? "कानूनी जानकारी" : "Legal"}
              </h2>
              <ul className="mt-2">
                <li>
                  <Link
                    href="/privacy-policy"
                    className="inline-flex min-h-10 items-center text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {hindi ? "गोपनीयता नीति" : "Privacy policy"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-and-conditions"
                    className="inline-flex min-h-10 items-center text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {hindi ? "नियम और शर्तें" : "Terms & conditions"}
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </Container>
    </footer>
  );
}
