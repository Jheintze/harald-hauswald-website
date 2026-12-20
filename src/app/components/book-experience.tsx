"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { PointerEvent } from "react";
import { ArrowLink } from "./arrow-link";

type Gesture = {
  pointerId: number;
  startX: number;
  currentX: number;
  pageWidth: number;
  direction: "forward" | "back";
  surface: "cover-forward" | "cover-back" | "page-forward" | "page-back";
};

type BookLeafProps = {
  front: { src: string; alt: string };
  back: { src: string; alt: string };
  rotation: number;
  zIndex: number;
  dragging: boolean;
  onClick: () => void;
};

const turnTransition = "transform 850ms cubic-bezier(.2,.72,.25,1)";

function BookLeaf({ front, back, rotation, zIndex, dragging, onClick }: BookLeafProps) {
  return (
    <button
      type="button"
      data-book-surface
      className="cursor-grab active:cursor-grabbing absolute top-0 right-0 h-full w-1/2 touch-pan-y border-0 bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--foreground)]"
      style={{
        zIndex,
        transform: `rotateY(${rotation}deg)`,
        transformOrigin: "left center",
        transformStyle: "preserve-3d",
        transition: dragging ? "none" : turnTransition,
      }}
      onClick={onClick}
      aria-label={rotation < -90 ? `Zurück zu ${front.alt}` : `Seite umblättern: ${front.alt}`}
    >
      <span className="pointer-events-none absolute inset-0 bg-[color:var(--foreground)] shadow-[0_2px_5px_rgb(0_0_0_/_0.16)] [backface-visibility:hidden]">
        <span className="absolute inset-0">
          <Image src={front.src} alt={front.alt} fill sizes="(max-width: 850px) 44vw, 380px" className="pointer-events-none object-cover" />
        </span>
      </span>
      <span className="pointer-events-none absolute inset-0 bg-[color:var(--foreground)] shadow-[0_2px_5px_rgb(0_0_0_/_0.16)] [transform:rotateY(180deg)] [backface-visibility:hidden]">
        <span className="absolute inset-0">
          <Image src={back.src} alt={back.alt} fill sizes="(max-width: 850px) 44vw, 380px" className="pointer-events-none object-cover" />
        </span>
      </span>
    </button>
  );
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function BookExperience() {
  const [step, setStep] = useState(0);
  const [gesture, setGesture] = useState<Gesture | null>(null);
  const pointerStart = useRef<Gesture | null>(null);
  const suppressClick = useRef(false);

  const turnForward = () => setStep((current) => Math.min(3, current + 1));
  const turnBack = () => setStep((current) => Math.max(0, current - 1));

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("[data-book-arrow]")) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const onRight = event.clientX >= bounds.left + bounds.width / 2;
    let surface: Gesture["surface"];
    let direction: Gesture["direction"];

    if (step === 0) {
      if (!onRight) return;
      surface = "cover-forward";
      direction = "forward";
    } else if (onRight) {
      if (step >= 3) return;
      surface = "page-forward";
      direction = "forward";
    } else {
      surface = step === 1 ? "cover-back" : "page-back";
      direction = "back";
    }

    const start = {
      pointerId: event.pointerId,
      startX: event.clientX,
      currentX: event.clientX,
      pageWidth: bounds.width / 2,
      direction,
      surface,
    } satisfies Gesture;
    pointerStart.current = start;
    setGesture(start);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current?.pointerId !== event.pointerId) return;
    const next = { ...pointerStart.current, currentX: event.clientX };
    setGesture(next);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current;
    if (!start || start.pointerId !== event.pointerId) return;

    const distance = event.clientX - start.startX;
    pointerStart.current = null;
    setGesture(null);

    const shouldTurn = start.direction === "forward"
      ? distance < -Math.max(28, start.pageWidth * 0.16)
      : distance > Math.max(28, start.pageWidth * 0.16);

    if (Math.abs(distance) > 8) {
      suppressClick.current = true;
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 0);
    }

    if (shouldTurn) {
      if (start.direction === "forward") turnForward();
      else turnBack();
    }
  };

  const handlePointerCancel = () => {
    pointerStart.current = null;
    setGesture(null);
  };

  const handleSurfaceClick = (direction: "forward" | "back") => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    if (direction === "forward") turnForward();
    else turnBack();
  };

  const rotationFor = (surface: Gesture["surface"], turned: boolean) => {
    if (gesture?.surface === surface) {
      const delta = gesture.currentX - gesture.startX;
      const progress = clamp(Math.abs(delta) / gesture.pageWidth, 0, 1);
      if (gesture.direction === "forward") return delta < 0 ? -180 * progress : 0;
      return delta > 0 ? -180 + 180 * progress : -180;
    }
    return turned ? -180 : 0;
  };

  const rightPage = step < 2
    ? { src: "/placeholders/bookpage1.jpg", alt: "Person in einer Kapuze am Ufer, erste Buchseite" }
    : step === 2
      ? { src: "/placeholders/Natur2.jpg", alt: "Nahaufnahme eines Bären im Schnee" }
      : { src: "/placeholders/City3.jpg", alt: "Schmale Gasse zwischen hohen Backsteinhäusern" };

  return (
    <div className="relative w-full max-w-[760px] max-[850px]:max-w-full">
      <nav className="mb-3 flex items-center justify-between" aria-label="Buchnavigation">
        {step > 0 ? (
          <button
            type="button"
            data-book-arrow
            className="grid size-9 place-items-center border border-white/15 bg-transparent text-[17px] text-white/70 hover:border-white/35 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            onClick={turnBack}
            aria-label={step === 1 ? "Buch schließen" : "Zurückblättern"}
          >
            <span aria-hidden="true">←</span>
          </button>
        ) : <span />}
        {step < 3 && (
          <button
            type="button"
            data-book-arrow
            className="grid size-9 place-items-center border border-white/15 bg-transparent text-[17px] text-white/70 hover:border-white/35 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            onClick={turnForward}
            aria-label={step === 0 ? "Buch öffnen" : "Weiterblättern"}
          >
            <span aria-hidden="true">→</span>
          </button>
        )}
      </nav>

      <div
        className="relative aspect-[2/1] w-full touch-pan-y [perspective:1800px]"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        {step > 0 && (
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-[color:var(--foreground)] shadow-[inset_-8px_0_12px_rgb(0_0_0_/_0.08)]" aria-hidden="true" />
        )}

        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[color:var(--foreground)] shadow-[2px_4px_8px_rgb(0_0_0_/_0.22)]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-y-[1%] right-0 z-[1] w-1/2 bg-[color:var(--foreground)]" aria-hidden="true">
          <div className="absolute inset-0">
            <Image src={rightPage.src} alt={rightPage.alt} fill sizes="(max-width: 850px) 44vw, 380px" className="pointer-events-none object-cover" />
          </div>
        </div>

        {step >= 2 && (
          <BookLeaf
            front={{ src: "/placeholders/Natur2.jpg", alt: "Naturaufnahme mit einem Bären im Schnee" }}
            back={{ src: "/placeholders/City2.jpg", alt: "Blick über eine Stadt bis zur Küste" }}
            rotation={rotationFor(step >= 3 ? "page-back" : "page-forward", step >= 3)}
            dragging={gesture?.surface === (step >= 3 ? "page-back" : "page-forward")}
            zIndex={step >= 3 ? 30 : 10}
            onClick={() => handleSurfaceClick(step >= 3 ? "back" : "forward")}
          />
        )}

        {step >= 1 && (
          <BookLeaf
            front={{ src: "/placeholders/bookpage1.jpg", alt: "Erste Buchseite mit einer Person am Ufer" }}
            back={{ src: "/placeholders/Natur1.jpg", alt: "Bergkette über einem nebelverhangenen See" }}
            rotation={rotationFor(step >= 2 ? "page-back" : "page-forward", step >= 2)}
            dragging={gesture?.surface === (step >= 2 ? "page-back" : "page-forward")}
            zIndex={step >= 2 ? 20 : 10}
            onClick={() => handleSurfaceClick(step >= 2 ? "back" : "forward")}
          />
        )}

        <button
          type="button"
          data-book-surface
          className="cursor-grab active:cursor-grabbing absolute top-0 right-0 h-full w-1/2 touch-pan-y border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--foreground)]"
          style={{
            zIndex: step > 0 ? 5 : 20,
            transform: `rotateY(${rotationFor(step > 0 ? "cover-back" : "cover-forward", step > 0)}deg)`,
            transformOrigin: "left center",
            transformStyle: "preserve-3d",
            transition: gesture?.surface === (step > 0 ? "cover-back" : "cover-forward") ? "none" : turnTransition,
          }}
          onClick={() => handleSurfaceClick(step > 0 ? "back" : "forward")}
          aria-label={step > 0 ? "Buchdeckel schließen" : "Buch öffnen"}
          aria-expanded={step > 0}
        >
          <span className="pointer-events-none absolute inset-0 overflow-hidden bg-[var(--surface)] shadow-[0_12px_20px_rgb(0_0_0_/_0.24)] [backface-visibility:hidden]">
            <Image src="/kadeo.jpeg" alt="Cover des Fotobuchs KaDeO" fill sizes="(max-width: 850px) 44vw, 380px" className="pointer-events-none object-cover" priority />
            <span className="absolute inset-y-0 left-0 w-[1.5%] bg-black/15" aria-hidden="true" />
          </span>
          <span className="pointer-events-none absolute inset-0 border border-black/10 bg-[color:var(--foreground)] shadow-[inset_0_0_0_1px_rgb(0_0_0_/_0.05)] [transform:rotateY(180deg)] [backface-visibility:hidden]" aria-hidden="true" />
        </button>

        <span className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-40 w-px bg-black/10" aria-hidden="true" />
      </div>

      <div className="mt-7 flex items-center justify-between gap-6">
  <p className="m-0 text-[12px] leading-[1.6] text-[color:var(--muted)]">
   Öffnen Sie das Buch durch Ziehen oder Wischen und blättern Sie durch die ersten Seiten.
  </p>
    <ArrowLink href="/produkt/kadeo" className="shrink-0 gap-3 text-[11px]">
    Buch bestellen
  </ArrowLink>
</div>
    </div>
  );
}
