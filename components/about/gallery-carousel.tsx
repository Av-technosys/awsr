"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

type GalleryPhoto = {
  image: string;
  title: { en: string; hi: string };
};

type GalleryCarouselProps = {
  photos: GalleryPhoto[];
  language: "en" | "hi";
  onOpen: (index: number) => void;
};

const positions = [
  { x: ["0%", "-15%"], rotate: [0, -3], scale: [0.8, 0.8], zIndex: 0 },
  { x: ["15%", "0%"], rotate: [3, 0], scale: [0.8, 1], zIndex: 2 },
  { x: ["-15%", "15%"], rotate: [-3, 3], scale: [0.8, 0.8], zIndex: 1 },
];

export function GalleryCarousel({ photos, language, onOpen }: GalleryCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const reducedMotion = useReducedMotion();
  const hindi = language === "hi";

  function move(direction: number) {
    setActiveIndex((index) => (index + direction + photos.length) % photos.length);
  }

  return (
    <div
      role="region"
      tabIndex={0}
      aria-roledescription={hindi ? "कैरोसेल" : "carousel"}
      aria-label={hindi ? "आवास की झलक" : "Inside the residency"}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          event.currentTarget.focus();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      className="overflow-hidden py-10 focus-visible:outline-2 focus-visible:outline-primary sm:py-14"
    >
      <div className="relative mx-auto aspect-[4/3] w-[calc(100%-4rem)] max-w-[960px] sm:aspect-[8/5]">
        <div
          key={activeIndex}
          className="absolute inset-0 touch-pan-y"
          onPointerDown={(event) => {
            pointerStart.current = { x: event.clientX, y: event.clientY };
            swiped.current = false;
          }}
          onPointerUp={(event) => {
            if (!pointerStart.current) return;
            const x = event.clientX - pointerStart.current.x;
            const y = event.clientY - pointerStart.current.y;
            pointerStart.current = null;
            if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) {
              swiped.current = true;
              move(x < 0 ? 1 : -1);
            }
          }}
          onPointerCancel={() => { pointerStart.current = null; }}
        >
          {positions.map((position, slot) => {
            const index = (activeIndex + slot - 1 + photos.length) % photos.length;
            const photo = photos[index];
            const current = slot === 1;

            return (
              <motion.button
                key={slot}
                type="button"
                tabIndex={current ? 0 : -1}
                aria-hidden={!current}
                aria-label={photo.title[language]}
                onClick={() => {
                  if (swiped.current) {
                    swiped.current = false;
                    return;
                  }
                  if (current) onOpen(activeIndex);
                }}
                initial={{ x: position.x[0], rotate: position.rotate[0], scale: 0.8 }}
                animate={reducedMotion
                  ? { x: position.x[1], rotate: position.rotate[1], scale: position.scale[1] }
                  : { x: position.x, rotate: position.rotate, scale: position.scale }}
                transition={reducedMotion ? { duration: 0 } : {
                  duration: 1,
                  ease: (progress) => progress === 1 ? 1 : 1 - 2 ** (-10 * progress),
                }}
                style={{ zIndex: position.zIndex }}
                className="absolute inset-0 size-full cursor-zoom-in overflow-hidden rounded-[10px] bg-section-bg shadow-[0_10px_40px_#00000080] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <Image
                  src={photo.image}
                  alt={photo.title[language]}
                  fill
                  draggable={false}
                  sizes="(min-width: 1120px) 960px, calc(100vw - 6rem)"
                  className="pointer-events-none object-cover select-none"
                />
              </motion.button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => move(-1)}
          aria-label={hindi ? "पिछली तस्वीर" : "Previous photo"}
          className="absolute top-1/2 left-0 z-10 flex size-12 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#101010] shadow-[0_8px_20px_#0006] transition-colors hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <ChevronLeft aria-hidden="true" className="size-6" />
        </button>
        <button
          type="button"
          onClick={() => move(1)}
          aria-label={hindi ? "अगली तस्वीर" : "Next photo"}
          className="absolute top-1/2 right-0 z-10 flex size-12 translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-[#101010] shadow-[0_8px_20px_#0006] transition-colors hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <ChevronRight aria-hidden="true" className="size-6" />
        </button>

        <div className="absolute right-0 bottom-2 left-0 z-10 flex justify-center sm:bottom-6">
          {photos.map((photo, index) => (
            <button
              key={photo.image}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={photo.title[language]}
              aria-pressed={activeIndex === index}
              className="flex min-h-11 w-6 cursor-pointer items-center justify-center rounded focus-visible:outline-2 focus-visible:outline-white"
            >
              <span className={`size-2.5 rounded-full shadow-sm sm:size-3 ${activeIndex === index ? "bg-white" : "bg-white/40"}`} />
            </button>
          ))}
        </div>
      </div>
      <p aria-live="polite" aria-atomic="true" className="mt-8 text-center font-secondary text-xl text-primary sm:mt-10 sm:text-2xl">
        <span className="mr-3 font-primary text-xs text-text-secondary tabular-nums">
          {String(activeIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
        </span>
        {photos[activeIndex].title[language]}
      </p>
    </div>
  );
}
