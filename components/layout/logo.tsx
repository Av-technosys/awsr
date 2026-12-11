import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — home`}
      className={cn("inline-flex shrink-0 items-center gap-3 rounded-sm", className)}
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
      <span className="font-secondary text-[1.05rem] leading-snug font-medium text-primary sm:text-lg">
        Agarwal Women’s
        <span className="block">Scholars Residency</span>
      </span>
    </Link>
  );
}
