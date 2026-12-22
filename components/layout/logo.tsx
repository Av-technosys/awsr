"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { useLanguage } from "@/components/providers/language-provider";

export function Logo({ className, compact = false, inverse = false }: { className?: string; compact?: boolean; inverse?: boolean }) {
  const { language } = useLanguage();
  const hindi = language === "hi";

  return (
    <Link
      href="/"
      aria-label={hindi ? `${site.nameHi} — होम` : `${site.name} — home`}
      className={cn("inline-flex min-w-0 items-center gap-3 rounded-sm", className)}
    >
      {/* Transparent margins */}
      <span className="relative block aspect-[416/454] w-14 shrink-0 overflow-hidden sm:w-16">
        <Image
          src="/common/logo.png"
          alt=""
          width={863}
          height={1080}
          sizes="(min-width: 640px) 133px, 117px"
          className="absolute -top-[66.74%] -left-[53.85%] h-auto w-[207.45%] max-w-none"
        />
      </span>
      <span className={cn("min-w-0 font-secondary text-[1.05rem] leading-snug font-medium transition-colors duration-300 sm:text-lg", inverse ? "text-white" : "text-primary", compact && "hidden sm:block")}>
        {hindi ? "अग्रवाल विमेन्स" : "Agarwal Women’s"}
        <span className="block">{hindi ? "स्कॉलर्स रेज़िडेंसी" : "Scholars Residency"}</span>
      </span>
    </Link>
  );
}
