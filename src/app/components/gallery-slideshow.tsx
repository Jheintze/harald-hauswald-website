"use client";
import { useLocale, useTranslations } from "../../i18n/provider";
import { galleryImage } from "../../i18n/content";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { TouchEvent, PointerEvent } from "react";
import { ArrowLink } from "./arrow-link";
import type { GalleryImage } from "../gallery/gallery-data";
import { productForImage } from "../shop/products";

type GallerySlideshowProps = {
  categoryTitle: string;
  categoryTitleEn: string;
  seriesTitle: string;
  seriesTitleEn: string;
  images: GalleryImage[];
};

function getCounter(index: number, total: number) {
  return `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
}

export function GallerySlideshow({
  categoryTitle: categoryTitleDe,
  categoryTitleEn,
  seriesTitle: seriesTitleDe,
  seriesTitleEn,
  images: sourceImages,
}: GallerySlideshowProps) {
  const t = useTranslations();
  const locale = useLocale();
  const categoryTitle = locale === "en" ? categoryTitleEn : categoryTitleDe;
  const seriesTitle = locale === "en" ? seriesTitleEn : seriesTitleDe;
  const images = sourceImages.map((image) => galleryImage(image, locale));
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const touchStartX = useRef<number | null>(null);
  const mouseDragStartX = useRef<number | null>(null);
  const suppressNextClick = useRef(false);
  const openerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const count = images.length;
  const previousIndex = (activeIndex - 1 + count) % count;
  const nextIndex = (activeIndex + 1) % count;
  const activeImage = images[activeIndex];
  const activeProduct = productForImage(activeImage.src);
  const transition = {
    duration: shouldReduceMotion ? 0 : 0.28,
    ease: "easeOut" as const,
  };
  const [lightboxArrowsVisible, setLightboxArrowsVisible] = useState(true);
  const lightboxArrowsTimeout = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + count) % count);
  };

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % count);
  };

  const revealLightboxArrows = useCallback(() => {
    setLightboxArrowsVisible(true);

    if (lightboxArrowsTimeout.current) {
      clearTimeout(lightboxArrowsTimeout.current);
    }

    lightboxArrowsTimeout.current = setTimeout(() => {
      setLightboxArrowsVisible(false);
    }, 3000);
  }, []);

  const openLightbox = (button: HTMLButtonElement) => {
    openerRef.current = button;
    setLightboxArrowsVisible(true);
    setLightboxOpen(true);

    if (lightboxArrowsTimeout.current) {
      clearTimeout(lightboxArrowsTimeout.current);
    }

    lightboxArrowsTimeout.current = setTimeout(() => {
      setLightboxArrowsVisible(false);
    }, 3000);
  };

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const delta =
      touchStartX.current -
      (event.changedTouches[0]?.clientX ?? touchStartX.current);
    touchStartX.current = null;
    if (Math.abs(delta) < 48) return;
    if (delta > 0) showNext();
    else showPrevious();
  };

  const handleMouseDragStart = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    mouseDragStartX.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleMouseDragEnd = (event: PointerEvent<HTMLElement>) => {
    if (mouseDragStartX.current === null) return;

    const delta = mouseDragStartX.current - event.clientX;
    mouseDragStartX.current = null;

    if (Math.abs(delta) < 50) return;

    suppressNextClick.current = true;

    if (delta > 0) showNext();
    else showPrevious();
  };

  const handleMouseDragCancel = () => {
    mouseDragStartX.current = null;
  };

  useEffect(() => {
    if (!lightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      revealLightboxArrows();
      if (event.key === "Escape") {
        event.preventDefault();
        setLightboxOpen(false);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((index) => (index - 1 + count) % count);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((index) => (index + 1) % count);
      } else if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          ),
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      openerRef.current?.focus();

      if (lightboxArrowsTimeout.current) {
        clearTimeout(lightboxArrowsTimeout.current);
      }
    };
  }, [lightboxOpen, count, revealLightboxArrows]);

  return (
    <main className="mx-auto w-[min(100%,1720px)] px-[clamp(22px,5.2vw,88px)] pt-8 pb-[clamp(64px,8vw,112px)] max-[650px]:px-5 max-[650px]:pt-5">
      <div className="flex items-center justify-between gap-5 border-b border-[color:var(--border)] pb-5">
        <div>
          <p className="m-0 font-mono text-[9px] uppercase tracking-[0.07em] text-[color:var(--muted)]">
            {categoryTitle}
          </p>
          <h1 className="mt-[9px] mb-0 text-[27px] font-[430] leading-[1.05] tracking-[-0.06em] max-[650px]:text-[24px]">
            {seriesTitle}
          </h1>
        </div>
        <ArrowLink
          href="/gallery"
          className="gap-3 text-[11px] max-[650px]:text-[10px]"
        >
          {t["common.backGallery"]}
        </ArrowLink>
      </div>

      <section
        className="relative mx-auto mt-7 flex h-[min(68svh,680px)] min-h-[360px] w-full max-w-[1240px] touch-pan-y items-center justify-center overflow-hidden max-[650px]:mt-5 max-[650px]:h-[min(66svh,600px)] max-[650px]:min-h-[340px]"
        aria-label={`${t["gallery.series"]} ${seriesTitle}`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          touchStartX.current = null;
        }}
      >
        <button
          className="absolute left-0 top-1/2 z-0 h-[76%] w-[30%] -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-[var(--surface)] opacity-35 focus-visible:z-20 focus-visible:outline-1 focus-visible:outline-[color:var(--foreground)]"
          onClick={showPrevious}
          aria-label={`${t["gallery.previous"]}: ${images[previousIndex].alt}`}
        >
          <Image
            src={images[previousIndex].src}
            alt=""
            fill
            sizes="(max-width: 650px) 24vw, 30vw"
            className="object-contain"
          />
        </button>
        <button
          ref={openerRef}
          className="relative z-10 h-[82%] w-[min(61.5%,460px)] cursor-grab overflow-hidden bg-[var(--surface)] focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--foreground)] active:cursor-grabbing max-[650px]:h-[78%] max-[650px]:w-[min(82%,380px)]"
          onDragStart={(event) => event.preventDefault()}
          onPointerDown={handleMouseDragStart}
          onPointerUp={handleMouseDragEnd}
          onPointerCancel={handleMouseDragCancel}
          onClick={(event) => {
            if (suppressNextClick.current) {
              suppressNextClick.current = false;
              return;
            }

            openLightbox(event.currentTarget);
          }}
          aria-label={`${t["gallery.enlarge"]}: ${activeImage.alt}`}
          aria-haspopup="dialog"
        >
          <span className="absolute inset-0 block">
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              draggable={false}
              sizes="(max-width: 650px) 82vw, 460px"
              className="object-contain"
            />
          </span>
        </button>
        <button
          className="absolute right-0 top-1/2 z-0 h-[76%] w-[30%] translate-x-1/2 -translate-y-1/2 overflow-hidden bg-[var(--surface)] opacity-35 focus-visible:z-20 focus-visible:outline-1 focus-visible:outline-[color:var(--foreground)]"
          onClick={showNext}
          aria-label={`${t["gallery.next"]}: ${images[nextIndex].alt}`}
        >
          <Image
            src={images[nextIndex].src}
            alt=""
            fill
            sizes="(max-width: 650px) 24vw, 30vw"
            className="object-contain"
          />
        </button>

        <button
          className="absolute left-2 top-1/2 z-20 grid size-10 -translate-y-1/2 place-items-center border border-white/20 bg-black/35 text-[20px] text-white/90 hover:bg-black/60 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-white max-[650px]:left-1 max-[650px]:size-9"
          onClick={showPrevious}
          aria-label={t["gallery.previous"]}
        >
          <span aria-hidden="true">←</span>
        </button>
        <button
          className="absolute right-2 top-1/2 z-20 grid size-10 -translate-y-1/2 place-items-center border border-white/20 bg-black/35 text-[20px] text-white/90 hover:bg-black/60 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-white max-[650px]:right-1 max-[650px]:size-9"
          onClick={showNext}
          aria-label={t["gallery.next"]}
        >
          <span aria-hidden="true">→</span>
        </button>
      </section>

      <div
        className="mt-3 flex justify-center font-mono text-[10px] tracking-[0.04em] text-[color:var(--muted)]"
        aria-live="polite"
      >
        {getCounter(activeIndex, count)}
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            ref={dialogRef}
            className="fixed inset-0 z-[100] bg-[#0a0a0a] text-[color:var(--foreground)]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            tabIndex={-1}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setLightboxOpen(false);
            }}
          >
            <h2 className="sr-only" id="lightbox-title">
              {seriesTitle} — {activeImage.alt}
            </h2>
            <button
              ref={closeButtonRef}
              className="absolute top-5 right-6 z-20 grid size-11 place-items-center border border-white/20 bg-black/25 text-[25px] text-white/90 hover:bg-black/55 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-white max-[650px]:top-3 max-[650px]:right-3"
              onClick={() => setLightboxOpen(false)}
              aria-label={t["gallery.close"]}
            >
              <span aria-hidden="true">×</span>
            </button>

            <div
              className="absolute inset-x-[72px] top-[58px] bottom-[70px] touch-pan-y max-[650px]:inset-x-3 max-[650px]:top-[52px] max-[650px]:bottom-[76px]"
              onDragStart={(event) => event.preventDefault()}
              onPointerDown={handleMouseDragStart}
              onPointerUp={(event) => {
                handleMouseDragEnd(event);
                revealLightboxArrows();
              }}
              onPointerCancel={handleMouseDragCancel}
              onTouchStart={(event) => {
                revealLightboxArrows();
                handleTouchStart(event);
              }}
              onTouchEnd={(event) => {
                handleTouchEnd(event);
                revealLightboxArrows();
              }}
              onTouchCancel={() => {
                touchStartX.current = null;
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  className="absolute inset-0"
                  key={`lightbox-${activeImage.src}`}
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, scale: 0.99 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={transition}
                >
                  <Image
                    src={activeImage.src}
                    alt={activeImage.alt}
                    fill
                    draggable={false}
                    sizes="100vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              className={`absolute top-1/2 left-5 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-none border border-white/15 bg-black/40 text-2xl text-white transition-opacity duration-300 max-[650px]:left-2 max-[650px]:size-9 ${
                lightboxArrowsVisible
                  ? "max-[650px]:opacity-100"
                  : "max-[650px]:pointer-events-none max-[650px]:opacity-0"
              }`}
              onClick={() => {
                showPrevious();
                revealLightboxArrows();
              }}
              aria-label={t["gallery.previous"]}
            >
              ←
            </button>
            <button
              className={`absolute top-1/2 right-5 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-none border border-white/15 bg-black/40 text-2xl text-white transition-opacity duration-300 max-[650px]:right-2 max-[650px]:size-9 ${
                lightboxArrowsVisible
                  ? "max-[650px]:opacity-100"
                  : "max-[650px]:pointer-events-none max-[650px]:opacity-0"
              }`}
              onClick={() => {
                showNext();
                revealLightboxArrows();
              }}
              aria-label={t["gallery.next"]}
            >
              →
            </button>

            <div className="absolute inset-x-6 bottom-5 flex items-end justify-between gap-4 max-[650px]:inset-x-4 max-[650px]:bottom-4">
              <span
                className="font-mono text-[10px] tracking-[0.04em] text-white/65"
                aria-live="polite"
              >
                {getCounter(activeIndex, count)}
              </span>
              {activeProduct && (
                <ArrowLink
                  href={`/produkt/${activeProduct.slug}`}
                  className="gap-2 border-white/25 pb-[5px] text-[11px] opacity-75 max-[650px]:text-[10px]"
                >
                  {t["gallery.print"]}
                </ArrowLink>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
