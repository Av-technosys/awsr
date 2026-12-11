"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Phone } from "lucide-react";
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

const desktopNavigation = navigation.filter((item) => item.href !== "/contact");

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b border-border bg-background">
      <div className="bg-primary text-text-inverse">
        <Container padded={false} className="flex min-h-10 items-center justify-between gap-4 py-2 text-xs">
          <p className="hidden sm:block">An initiative of {site.organisation}</p>
          <a
            href={site.phones[0].href}
            className="inline-flex items-center gap-2 rounded-sm hover:underline focus-visible:outline-white"
          >
            <Phone aria-hidden="true" className="size-3.5" />
            <span>{site.phones[0].label}</span>
            <span className="border-l border-white/25 pl-3 text-white/80">Jaipur, Rajasthan</span>
          </a>
        </Container>
      </div>

      <Container padded={false} className="flex min-h-24 items-center justify-between gap-4 py-4 lg:min-h-28">
        <Logo />

        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          {desktopNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="relative py-3 text-sm font-medium text-text-secondary transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-secondary after:transition-transform hover:text-primary hover:after:scale-x-100 aria-[current=page]:text-primary aria-[current=page]:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <ButtonLink
          href="/contact"
          aria-current={pathname === "/contact" ? "page" : undefined}
          className="hidden lg:inline-flex"
        >
          Contact us
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </ButtonLink>

        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="shrink-0 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu aria-hidden="true" className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent className="w-[min(90vw,24rem)] gap-0 overflow-y-auto">
            <SheetHeader className="border-b px-6 pt-8 pb-6">
              <SheetTitle className="font-secondary text-2xl text-primary">Explore AWSR</SheetTitle>
              <SheetDescription>Agarwal Women’s Scholars Residency, Jaipur</SheetDescription>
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
                    {item.label}
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </Container>
    </header>
  );
}
