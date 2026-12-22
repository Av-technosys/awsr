"use client";

import { AirVent, Cctv, UserCheck, Utensils, Wifi } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";

const trustItems = [
  {
    icon: Cctv,
    label: {
      en: "24×7 CCTV Surveillance",
      hi: "24×7 सीसीटीवी निगरानी",
    },
  },
  {
    icon: UserCheck,
    label: {
      en: "Women Wardens",
      hi: "महिला वार्डन",
    },
  },
  {
    icon: Wifi,
    label: {
      en: "Wi-Fi Enabled",
      hi: "वाई-फाई सुविधा",
    },
  },
  {
    icon: AirVent,
    label: {
      en: "AC Rooms",
      hi: "एसी कमरे",
    },
  },
  {
    icon: Utensils,
    label: {
      en: "Home-Style Vegetarian Meals",
      hi: "घर जैसा शाकाहारी भोजन",
    },
  },
] as const;

function StripGroup({
  language,
  ariaHidden = false,
}: {
  language: "en" | "hi";
  ariaHidden?: boolean;
}) {
  return (
    <ul
      aria-hidden={ariaHidden || undefined}
      className="flex shrink-0 items-center"
    >
      {trustItems.map((item) => {
        const Icon = item.icon;
        return (
          <li
            key={item.label.en}
            className="flex shrink-0 items-center gap-2.5 pr-10 sm:pr-14"
          >
            <Icon aria-hidden="true" className="size-4 shrink-0 text-white/90" />
            <span className="text-sm font-medium whitespace-nowrap text-text-inverse sm:text-base">
              {item.label[language]}
            </span>
            <span
              aria-hidden="true"
              className="ml-6 size-1.5 shrink-0 rounded-full bg-secondary sm:ml-10"
            />
          </li>
        );
      })}
    </ul>
  );
}

export function TrustStrip() {
  const { language } = useLanguage();

  return (
    <section
      aria-label={language === "hi" ? "मुख्य सुविधाएँ" : "Key residence highlights"}
      className="overflow-hidden border-b border-border bg-primary py-3 text-text-inverse sm:py-3.5"
    >
      <div className="animate-marquee flex w-max items-center hover:[animation-play-state:paused]">
        <StripGroup language={language} />
        <StripGroup language={language} ariaHidden />
        <StripGroup language={language} ariaHidden />
        <StripGroup language={language} ariaHidden />
      </div>
    </section>
  );
}
