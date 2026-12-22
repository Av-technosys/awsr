"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { testimonials } from "./testimonials-content";

const fade: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, y: -6, transition: { duration: 0.25 } },
};

const reducedFade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.15 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

const cardSlide: Variants = {
  hidden: (direction: number) => ({ opacity: 0, x: direction * 40, scale: 0.98 }),
  visible: {
    opacity: 1, x: 0, scale: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (direction: number) => ({
    opacity: 0, x: direction * -40, scale: 0.98,
    transition: { duration: 0.3, ease: [0.4, 0, 1, 1] },
  }),
};

const dissolve: Variants = {
  hidden: { opacity: 0, y: 8, filter: "blur(4px)" },
  visible: (index: number) => ({
    opacity: 1, x: 0, y: 0, rotate: 0, filter: "blur(0px)",
    transition: { duration: 0.3, delay: index * 0.002 },
  }),
  exit: (index: number) => ({
    opacity: 0,
    x: 12 + (index * 11) % 36,
    y: -8 - (index * 7) % 24,
    rotate: (index % 5 - 2) * 3,
    filter: "blur(6px)",
    transition: { duration: 0.28, delay: (index % 13) * 0.012, ease: "easeIn" },
  }),
};

function TestimonialVideo({ src, label }: { src: string; label: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !reducedMotion) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    }, { threshold: 0.35 });

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [reducedMotion]);

  return (
    <video
      ref={videoRef}
      src={src}
      aria-label={label}
      poster="/Home/testimonial-poster.jpg"
      width={720}
      height={1280}
      controls
      muted
      loop
      playsInline
      preload="metadata"
      className="aspect-[9/16] h-auto w-full max-w-full rounded-xl bg-primary object-contain"
    >
      <a href={src}>{label}</a>
    </video>
  );
}

export function TestimonialsSection() {
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reducedMotion = useReducedMotion();
  const hindi = language === "hi";
  const testimonial = testimonials[activeIndex];
  const fadeVariants = reducedMotion ? reducedFade : fade;

  function move(direction: number) {
    setDirection(direction);
    setActiveIndex((index) => (index + direction + testimonials.length) % testimonials.length);
  }

  return (
    <section aria-labelledby="home-testimonials-title" className="overflow-hidden border-t border-border py-12 sm:py-16 lg:py-20">
      <Container>
        <h2 id="home-testimonials-title" className="text-center font-secondary font-normal text-primary">
          {hindi ? "छात्राओं के अनुभव" : "Testimonials"}
        </h2>

        <div
          role="region"
          aria-roledescription={hindi ? "कैरोसेल" : "carousel"}
          aria-label={hindi ? "छात्राओं के अनुभव" : "Student testimonials"}
          className="mx-auto mt-8 grid min-w-0 max-w-6xl grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-x-10 lg:mt-12 lg:grid-cols-[27.5rem_minmax(0,1fr)] lg:gap-x-12"
        >
          <div className="relative order-1 col-start-1 row-start-1 mx-auto aspect-[9/16] w-[calc(100%-5.5rem)] max-w-[300px] overflow-hidden rounded-xl bg-primary sm:max-w-[340px] md:ml-11 md:mr-auto">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={reducedMotion ? reducedFade : cardSlide}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="absolute inset-0"
              >
                <TestimonialVideo src={testimonial.video} label={hindi ? "छात्रा का वीडियो अनुभव" : "Student video testimonial"} />
              </motion.div>
            </AnimatePresence>
          </div>

          <figure className="relative order-3 col-start-1 row-start-2 w-full min-w-0 max-w-xl justify-self-center px-1 md:col-start-2 md:row-start-1 md:px-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${activeIndex}-${language}`}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <motion.span aria-hidden="true" variants={fadeVariants} className="block h-16 font-secondary text-8xl leading-none text-secondary">
                  “
                </motion.span>
                <blockquote className="relative mt-4 font-secondary text-xl leading-relaxed text-primary sm:text-2xl sm:leading-relaxed">
                  <span className="sr-only">{testimonial.quote[language]}</span>
                  <span aria-hidden="true">
                    {testimonial.quote[language].split(" ").map((word, index) => (
                      <span key={index} className="inline-block max-w-full break-words">
                        <motion.span
                          custom={index}
                          variants={reducedMotion ? reducedFade : dissolve}
                          className="inline-block"
                        >
                          {word}
                        </motion.span>
                        {"\u00A0"}
                      </span>
                    ))}
                  </span>
                  {!reducedMotion && (
                    <span aria-hidden="true" className="pointer-events-none absolute inset-0">
                      {Array.from({ length: 24 }, (_, index) => (
                        <motion.span
                          key={index}
                          className="absolute size-0.5 rounded-full bg-primary/40"
                          style={{ left: `${10 + (index * 17) % 80}%`, top: `${8 + (index * 23) % 84}%` }}
                          variants={{
                            hidden: { opacity: 0 },
                            visible: { opacity: 0 },
                            exit: {
                              opacity: [0, 0.5, 0],
                              x: [0, 20, 40 + index % 20],
                              y: [0, -10, -24 - index % 16],
                              transition: { duration: 0.4, delay: (index % 8) * 0.01 },
                            },
                          }}
                        />
                      ))}
                    </span>
                  )}
                </blockquote>
                <motion.figcaption variants={fadeVariants} className="mt-8 flex items-center justify-end gap-4 text-right">
                  <span aria-hidden="true" className="h-px w-10 bg-secondary" />
                  <div>
                    <span className="block text-base font-semibold text-primary">{testimonial.name[language]}</span>
                    <span className="mt-1 block text-sm text-text-secondary">{testimonial.role[language]}</span>
                  </div>
                </motion.figcaption>
              </motion.div>
            </AnimatePresence>
          </figure>

          <div className="pointer-events-none relative z-10 order-2 col-start-1 row-start-1 mx-auto aspect-[9/16] w-[calc(100%-5.5rem)] max-w-[300px] sm:max-w-[340px] md:ml-11 md:mr-auto">
            <Button variant="ghost" size="icon" onClick={() => move(-1)} aria-label={hindi ? "पिछला अनुभव" : "Previous testimonial"} className="pointer-events-auto absolute top-1/2 -left-1 -translate-x-full -translate-y-1/2 hover:bg-transparent hover:text-secondary active:bg-transparent">
              <ArrowLeft aria-hidden="true" className="size-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => move(1)} aria-label={hindi ? "अगला अनुभव" : "Next testimonial"} className="pointer-events-auto absolute top-1/2 -right-1 translate-x-full -translate-y-1/2 hover:bg-transparent hover:text-secondary active:bg-transparent">
              <ArrowRight aria-hidden="true" className="size-5" />
            </Button>
          </div>
          <span aria-live="polite" aria-atomic="true" className="sr-only">{testimonial.name[language]}</span>
        </div>
      </Container>
    </section>
  );
}
