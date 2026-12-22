"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Languages, Menu, Phone } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { Logo } from "@/components/layout/logo";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navigation, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const desktopNavigation = navigation.filter((item) => item.href !== "/contact");

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function getScrolled() {
  return window.scrollY > 40;
}

function getServerScrolled() {
  return false;
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, toggleLanguage } = useLanguage();
  const hindi = language === "hi";
  const scrolled = useSyncExternalStore(subscribeToScroll, getScrolled, getServerScrolled);
  const home = pathname === "/";
  const transparent = home && !scrolled;

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    function closeMobileMenu(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false);
    }
    desktop.addEventListener("change", closeMobileMenu);
    return () => desktop.removeEventListener("change", closeMobileMenu);
  }, []);

  return (
    <header className={cn(
      "z-40 transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none",
      home ? "sticky top-0" : "relative border-b",
      transparent ? "border-transparent bg-transparent" : "border-border bg-background",
      home && scrolled && "shadow-sm"
    )}>
      <div className="bg-primary text-text-inverse">
        <Container className="flex min-h-10 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2 text-xs">
          <p className="hidden md:block">
            {hindi ? `${site.organisationHi} की एक पहल` : `An initiative of ${site.organisation}`}
          </p>
          <div className="flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-1 md:w-auto md:justify-start">
            <a
              href={site.phones[0].href}
              className="inline-flex items-center gap-2 rounded-sm whitespace-nowrap hover:underline focus-visible:outline-white"
            >
              <Phone aria-hidden="true" className="size-3.5 shrink-0" />
              {site.phones[0].label}
            </a>
            <span className="border-l border-white/25 pl-3 whitespace-nowrap text-white/80">
              {hindi ? "जयपुर, राजस्थान" : "Jaipur, Rajasthan"}
            </span>
          </div>
        </Container>
      </div>

      <Container className="flex min-h-20 items-center justify-between gap-2 py-2 sm:min-h-24 sm:gap-4 sm:py-3 lg:min-h-28 lg:py-4">
        <Logo compact inverse={transparent} />

        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {desktopNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={cn(
                "relative py-3 text-sm font-medium transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-secondary after:transition-transform hover:after:scale-x-100 aria-[current=page]:after:scale-x-100",
                transparent
                  ? "text-white/80 hover:text-white aria-[current=page]:text-white"
                  : "text-text-secondary hover:text-primary aria-[current=page]:text-primary"
              )}
            >
              {hindi ? item.labelHi : item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleLanguage}
            aria-label={hindi ? "Switch to English" : "हिंदी में बदलें"}
            className={cn("gap-1.5 px-2", transparent && "text-white hover:bg-white/10 active:bg-white/15")}
          >
            <Languages aria-hidden="true" className="size-4" />
            <span lang={hindi ? "en" : "hi"}>{hindi ? "English" : "हिंदी"}</span>
          </Button>
          <ButtonLink
            href="/contact"
            variant={transparent ? "secondary" : "default"}
            aria-current={pathname === "/contact" ? "page" : undefined}
            className="hidden lg:inline-flex"
          >
            {hindi ? "संपर्क करें" : "Contact us"}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </ButtonLink>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant={transparent ? "outline-inverse" : "outline"}
                size="icon"
                className="shrink-0 lg:hidden"
                aria-label={hindi ? "नेविगेशन मेन्यू खोलें" : "Open navigation menu"}
              >
                <Menu aria-hidden="true" className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent className="h-dvh w-[min(90vw,24rem)] gap-0 overflow-y-auto overscroll-contain">
              <SheetHeader className="border-b px-6 pt-8 pr-14 pb-6">
                <SheetTitle className="font-secondary text-2xl text-primary">
                  {hindi ? site.nameHi : site.name}
                </SheetTitle>
                <SheetDescription>{hindi ? "जयपुर, राजस्थान" : "Jaipur, Rajasthan"}</SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="flex flex-col px-6 py-4">
                {navigation.map((item, index) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="flex min-h-16 items-center justify-between gap-4 border-b py-4 text-lg font-medium text-primary hover:text-secondary aria-[current=page]:text-secondary"
                  >
                    <span className="flex items-center gap-4">
                      <span aria-hidden="true" className="text-xs font-normal text-text-secondary">
                        0{index + 1}
                      </span>
                      {hindi ? item.labelHi : item.label}
                    </span>
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}
