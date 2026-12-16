"use client";

import { useState } from "react";
import Image from "next/image";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ArrowUpRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { site } from "@/lib/site";

interface ReelItem {
  id: string;
  title: { en: string; hi: string };
  thumbnail: string;
  /** Add an Instagram Reel URL (e.g. "https://www.instagram.com/reel/CODE/") to play embedded on-site. */
  reelUrl?: string;
  /** Or add a local MP4 path under public/ (e.g. "/reels/tour.mp4"). */
  videoSrc?: string;
}

const reels: ReelItem[] = [
  {
    id: "reel-1",
    title: {
      en: "Campus & Dining Glimpse",
      hi: "परिसर और भोजन कक्ष की झलक",
    },
    thumbnail: "/about/residence.jpg",
  },
  {
    id: "reel-2",
    title: {
      en: "Study-Focused Atmosphere",
      hi: "पढ़ाई के अनुकूल शांत वातावरण",
    },
    thumbnail: "/about/residence.jpg",
  },
  {
    id: "reel-3",
    title: {
      en: "Life at AWSR Jaipur",
      hi: "एडब्ल्यूएसआर जयपुर में जीवन",
    },
    thumbnail: "/about/residence.jpg",
  },
  {
    id: "reel-4",
    title: {
      en: "Residence Community Moments",
      hi: "आवास के सामुदायिक पल",
    },
    thumbnail: "/about/residence.jpg",
  },
];

function getInstagramEmbedUrl(url: string) {
  const clean = url.split("?")[0].replace(/\/+$/, "");
  return `${clean}/embed`;
}

export function InstagramReels() {
  const { language } = useLanguage();
  const hindi = language === "hi";
  const [startIndex, setStartIndex] = useState(0);
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);

  const visibleCount = Math.min(4, reels.length);
  const visibleReels = Array.from({ length: visibleCount }, (_, offset) => {
    return reels[(startIndex + offset) % reels.length];
  });

  function showPrevious() {
    setStartIndex((prev) => (prev - 1 + reels.length) % reels.length);
  }

  function showNext() {
    setStartIndex((prev) => (prev + 1) % reels.length);
  }

  return (
    <section
      aria-labelledby="instagram-reels-title"
      className="border-t border-border bg-section-bg py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-widest text-secondary uppercase">
              @awsresidency
            </p>
            <h2
              id="instagram-reels-title"
              className="mt-3 font-secondary font-normal text-primary"
            >
              {hindi ? "इंस्टाग्राम पर हमारी झलकियाँ" : "Reels & Moments on Instagram"}
            </h2>
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <p className="max-w-xs text-sm leading-6 text-text-secondary sm:hidden">
              {hindi ? "आवास जीवन की झलकियाँ" : "Explore residency life"}
            </p>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={showPrevious}
                aria-label={hindi ? "पिछली रील" : "Previous reel"}
                className="rounded-full bg-surface"
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={showNext}
                aria-label={hindi ? "अगली रील" : "Next reel"}
                className="rounded-full bg-surface"
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="-mx-4 flex snap-x snap-mandatory scroll-pl-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 sm:scroll-pl-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
          {visibleReels.map((reel) => {
            const hasInlineMedia = Boolean(reel.reelUrl || reel.videoSrc);
            const cardClass =
              "group relative aspect-[9/16] w-[68%] shrink-0 snap-start overflow-hidden rounded-xl border border-border bg-surface text-left shadow-sm transition-shadow hover:shadow-md sm:w-auto sm:shrink";

            const cardContent = (
              <>
                <Image
                  src={reel.thumbnail}
                  alt={reel.title[language]}
                  fill
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 68vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-primary/75 via-transparent to-transparent"
                />
                <span className="absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-full bg-surface/90 text-primary shadow-sm backdrop-blur-xs transition-transform group-hover:scale-105">
                  <Play aria-hidden="true" className="size-4 fill-current" />
                </span>
                <span className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 text-sm font-medium text-text-inverse">
                  <span>{reel.title[language]}</span>
                  {!hasInlineMedia && (
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                  )}
                </span>
              </>
            );

            if (hasInlineMedia) {
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => setActiveReel(reel)}
                  aria-label={reel.title[language]}
                  className={cardClass}
                >
                  {cardContent}
                </button>
              );
            }

            return (
              <a
                key={reel.id}
                href={`${site.socials.instagram}reels/`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${reel.title[language]} — ${hindi ? "इंस्टाग्राम पर देखें" : "Watch on Instagram"}`}
                className={cardClass}
              >
                {cardContent}
              </a>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center sm:mt-10">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="bg-surface tracking-widest uppercase"
          >
            <a
              href={site.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon
                icon={faInstagram}
                aria-hidden="true"
                className="size-4"
              />
              {hindi ? "फ़ॉलो करें" : "Follow Us"}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </Button>
        </div>
      </Container>

      <Dialog
        open={activeReel !== null}
        onOpenChange={(open) => {
          if (!open) setActiveReel(null);
        }}
      >
        <DialogContent className="sm:max-w-md">
          {activeReel && (
            <>
              <DialogTitle className="pr-8 font-secondary text-xl font-medium text-primary">
                {activeReel.title[language]}
              </DialogTitle>
              {activeReel.videoSrc ? (
                <video
                  src={activeReel.videoSrc}
                  controls
                  autoPlay
                  playsInline
                  className="aspect-[9/16] w-full rounded-lg border border-border bg-black object-cover"
                />
              ) : activeReel.reelUrl ? (
                <iframe
                  title={activeReel.title[language]}
                  src={getInstagramEmbedUrl(activeReel.reelUrl)}
                  className="aspect-[9/16] w-full rounded-lg border border-border bg-surface"
                  allowFullScreen
                />
              ) : null}
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
