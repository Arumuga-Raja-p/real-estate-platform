"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Grid3x3, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { PropertyImage } from "@/types/property";

const slideVariants: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 60 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: -dir * 60 }),
};

// Airbnb-style hero grid on the page (one large photo + up to four smaller
// ones), and a simple centered popup for viewing - just the photos, no
// property details duplicated into it: a big image, prev/next, and a
// thumbnail strip to jump directly to one.
export function PropertyGallery({ images, title }: { images: PropertyImage[]; title: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  const openPhoto = (index: number) => {
    setActive(index);
    setOpen(true);
  };

  const go = (dir: 1 | -1) => {
    setDirection(dir);
    setActive((i) => (i + dir + images.length) % images.length);
  };

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (images.length === 0) {
    return (
      <div className="flex h-72 items-center justify-center rounded-2xl bg-background-subtle text-sm text-foreground-muted sm:h-96">
        No images uploaded yet
      </div>
    );
  }

  const [large, ...rest] = images;
  const small = rest.slice(0, 4);

  return (
    <>
      <div className="relative overflow-hidden rounded-2xl">
        <div
          className={cn(
            "grid gap-2",
            small.length > 0 ? "grid-cols-1 sm:h-[420px] sm:grid-cols-4 sm:grid-rows-2" : "h-72 sm:h-96"
          )}
        >
          <button
            type="button"
            onClick={() => openPhoto(0)}
            aria-label={`View photo 1 of ${images.length}`}
            className={cn(
              "group relative block h-64 w-full overflow-hidden sm:h-full",
              small.length > 0 && "sm:col-span-2 sm:row-span-2"
            )}
          >
            <Image
              src={large.url}
              alt={title}
              fill
              priority
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>

          {small.map((image, i) => (
            <button
              key={image.id}
              type="button"
              onClick={() => openPhoto(i + 1)}
              aria-label={`View photo ${i + 2} of ${images.length}`}
              className="group relative hidden overflow-hidden sm:block"
            >
              <Image
                src={image.url}
                alt=""
                fill
                sizes="25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>

        {images.length > 1 && (
          <button
            type="button"
            onClick={() => openPhoto(0)}
            className="absolute bottom-4 right-4 flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-foreground shadow-md transition-transform hover:scale-[1.03]"
          >
            <Grid3x3 size={16} />
            Show all photos
          </button>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          overlayClassName="bg-black/70"
          className="flex max-h-[90vh] w-[calc(100%-2rem)] max-w-5xl flex-col gap-0 overflow-hidden rounded-2xl border-none bg-white p-0 text-foreground sm:max-w-5xl"
        >
          <DialogTitle className="sr-only">{title} — photos</DialogTitle>

          <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-5">
            <span className="text-sm font-medium text-foreground-muted">
              {active + 1} of {images.length}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="flex size-9 items-center justify-center rounded-full hover:bg-background-subtle"
            >
              <X size={18} />
            </button>
          </div>

          <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-background-subtle">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={images[active].id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
                className="absolute inset-0"
              >
                <Image src={images[active].url} alt={title} fill sizes="(min-width: 768px) 720px, 100vw" className="object-contain" priority />
              </motion.div>
            </AnimatePresence>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-foreground hover:bg-white"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-foreground hover:bg-white"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex shrink-0 gap-2 overflow-x-auto p-4">
              {images.map((image, i) => (
                <button
                  key={image.id}
                  type="button"
                  onClick={() => {
                    setDirection(i > active ? 1 : -1);
                    setActive(i);
                  }}
                  aria-label={`Go to photo ${i + 1}`}
                  className={cn(
                    "relative size-20 shrink-0 overflow-hidden rounded-lg border-2 transition-colors",
                    i === active ? "border-emerald" : "border-transparent brightness-90 hover:brightness-100"
                  )}
                >
                  <Image src={image.url} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
