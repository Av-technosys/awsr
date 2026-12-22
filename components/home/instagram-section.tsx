"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useLanguage } from "@/components/providers/language-provider";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

const posts = [
  {
    image: "/Home/Insta1.jpeg",
    href: "https://www.instagram.com/p/DgZ83Ucuf8b/",
    title: { en: "Accommodation for women scholars in Jaipur", hi: "जयपुर में छात्राओं के लिए आवास" },
  },
  {
    image: "/Home/Insta2.jpeg",
    href: "https://www.instagram.com/p/DgekA01ONmv/",
    title: { en: "A home away from home and residential facilities", hi: "घर से दूर घर जैसा सुकून और आवासीय सुविधाएँ" },
  },
  {
    image: "/Home/Insta3.jpeg",
    href: "https://www.instagram.com/p/Dgl_-dCEpY8/",
    title: { en: "Support for higher education and competitive exam preparation", hi: "उच्च शिक्षा और प्रतियोगी परीक्षाओं की तैयारी के लिए सहयोग" },
  },
  {
    image: "/Home/Insta4.jpeg",
    href: "https://www.instagram.com/p/DhCYjdJOjAX/",
    title: { en: "Affordable accommodation and meals for students", hi: "छात्राओं के लिए किफायती आवास और भोजन" },
  },
];

export function InstagramSection() {
  const { language } = useLanguage();
  const hindi = language === "hi";

  return (
    <section aria-labelledby="home-instagram-title" className="py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="mb-8 flex flex-col items-center gap-3 text-center lg:mb-10">
          <h2 id="home-instagram-title" className="font-secondary font-normal text-primary">
            {hindi ? "हमारे इंस्टाग्राम से" : "From our Instagram"}
          </h2>
          <a
            href={site.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={hindi ? "@awsresidency का इंस्टाग्राम पेज (नए टैब में)" : "@awsresidency on Instagram (opens in a new tab)"}
            className="inline-flex min-h-11 items-center gap-2.5 text-sm font-medium text-primary transition-colors hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <FontAwesomeIcon icon={faInstagram} aria-hidden="true" className="size-4 text-secondary" />
            @awsresidency
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {posts.map((post) => (
            <a
              key={post.href}
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${post.title[language]} — ${hindi ? "इंस्टाग्राम पर देखें (नए टैब में)" : "View on Instagram (opens in a new tab)"}`}
              className="relative block aspect-[4/5] min-w-0 overflow-hidden rounded-md bg-section-bg shadow-md transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transform-none"
            >
              <Image
                src={post.image}
                alt={post.title[language]}
                fill
                sizes="(min-width: 1280px) 286px, (min-width: 1024px) 25vw, 50vw"
                className="object-contain"
              />
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
