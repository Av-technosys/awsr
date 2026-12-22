"use client";

import Image from "next/image";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type ImagePreviewProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
};

export function ImagePreview({ src, alt, sizes, className }: ImagePreviewProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={alt}
          className={cn(
            "relative block w-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
            className
          )}
        >
          <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
        </button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[calc(100dvh-2rem)] overflow-y-auto p-4 sm:max-w-[min(64rem,calc(100vw-2rem))] sm:p-6"
      >
        <DialogTitle className="min-w-0 pr-10 font-secondary text-xl font-medium break-words text-primary">
          {alt}
        </DialogTitle>
        <div className="relative h-[60dvh] w-full sm:h-[min(70dvh,48rem)]">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 976px, 95vw"
            className="object-contain"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
