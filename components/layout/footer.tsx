import Link from "next/link";
import { faFacebookF, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import { navigation, site } from "@/lib/site";

const footerNavigation = [...navigation, { label: "Members", href: "/members" }];
const socialLinks = [
  { label: "Instagram", href: site.socials.instagram, icon: faInstagram },
  { label: "Facebook", href: site.socials.facebook, icon: faFacebookF },
];

export async function Footer() {
  "use cache";

  return (
    <footer className="border-t border-border bg-section-bg">
      <Container padded={false} className="py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Logo />
            <div className="mt-6 max-w-72">
              <p className="text-xs font-medium tracking-widest text-text-secondary uppercase">Operated by</p>
              <p className="mt-2 text-sm font-medium text-primary">{site.organisation}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`AWSR on ${social.label} (opens in a new tab)`}
                  className="inline-flex size-10 items-center justify-center text-primary"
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
            <h2 className="text-xs font-semibold tracking-widest text-primary uppercase">Explore</h2>
            <ul className="mt-5 space-y-1">
              {footerNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-10 items-center text-sm text-text-secondary transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="flex items-center gap-2 text-xs font-semibold tracking-widest text-primary uppercase">
              <MapPin aria-hidden="true" className="size-4" />
              Find us
            </h2>
            <address className="mt-5 text-sm leading-7 text-text-secondary not-italic">
              {site.address}
            </address>
            <p className="mt-3 text-xs leading-5 text-text-secondary">{site.addressNote}</p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-widest text-primary uppercase">Get in touch</h2>
            <div className="mt-5 space-y-1">
              {site.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="flex min-h-10 items-center gap-3 text-sm font-medium text-primary hover:underline"
                >
                  <Phone aria-hidden="true" className="size-4 shrink-0 text-text-secondary" />
                  {phone.label}
                </a>
              ))}
            </div>
            <Link
              href="/contact"
              className="mt-4 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-secondary hover:underline"
            >
              Contact us
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </Container>

      <div className="border-t border-border bg-background">
        <Container padded={false} className="flex flex-col justify-between gap-3 py-5 text-xs text-text-secondary sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} AWSR. All rights reserved.</p>
          <nav aria-label="Legal navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className="py-1 hover:text-primary hover:underline">
              Privacy policy
            </Link>
            <Link href="/terms-and-conditions" className="py-1 hover:text-primary hover:underline">
              Terms &amp; conditions
            </Link>
          </nav>
        </Container>
      </div>
    </footer>
  );
}
