"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { PointerEvent } from "react";

type BookLeafProps = {
  front: { src: string; alt: string };
  back: { src: string; alt: string };
  turned: boolean;
  zIndex: number;
  onTurn: () => void;
};

function BookLeaf({ front, back, turned, zIndex, onTurn }: BookLeafProps) {
  return (
    <button
      type="button"
      className="absolute top-0 right-0 z-10 h-full w-1/2 touch-pan-y border-0 bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--foreground)]"
      style={{
        zIndex,
        transform: `rotateY(${turned ? -180 : 0}deg)`,
        transformOrigin: "left center",
        transformStyle: "preserve-3d",
        transition: "transform 850ms cubic-bezier(.2,.72,.25,1)",
      }}
      onClick={onTurn}
      aria-label={turned ? `Zurück zu ${front.alt}` : `Seite umblättern: ${front.alt}`}
    >
      <span className="absolute inset-0 bg-[color:var(--foreground)] shadow-[0_2px_5px_rgb(0_0_0_/_0.16)] [backface-visibility:hidden]">
        <span className="absolute inset-[7%]">
          <Image src={front.src} alt={front.alt} fill sizes="(max-width: 850px) 44vw, 380px" className="object-contain" />
        </span>
      </span>
      <span className="absolute inset-0 bg-[color:var(--foreground)] shadow-[0_2px_5px_rgb(0_0_0_/_0.16)] [transform:rotateY(180deg)] [backface-visibility:hidden]">
        <span className="absolute inset-[7%]">
          <Image src={back.src} alt={back.alt} fill sizes="(max-width: 850px) 44vw, 380px" className="object-contain" />
        </span>
      </span>
    </button>
  );
}

export function BookExperience() {
  const [step, setStep] = useState(0);
  const pointerStart = useRef<number | null>(null);
  const dragged = useRef(false);

  const turnForward = () => setStep((current) => Math.min(3, current + 1));
  const turnBack = () => setStep((current) => Math.max(0, current - 1));

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStart.current = event.clientX;
    dragged.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current === null) return;
    const distance = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(distance) < 44) return;
    dragged.current = true;
    if (distance < 0) turnForward();
    else turnBack();
  };

  const turnFromClick = (direction: "forward" | "back") => {
    if (dragged.current) {
      dragged.current = false;
      return;
    }
    if (direction === "forward") turnForward();
    else turnBack();
  };

  const rightPage = step < 2
    ? { src: "/placeholders/bookpage1.jpg", alt: "Person in einer Kapuze am Ufer, erste Buchseite" }
    : step === 2
      ? { src: "/placeholders/Natur2.jpg", alt: "Nahaufnahme eines Bären im Schnee" }
      : { src: "/placeholders/City3.jpg", alt: "Schmale Gasse zwischen hohen Backsteinhäusern" };

  return (
    <div
      className="relative aspect-[2/1] w-full max-w-[760px] touch-pan-y [perspective:1800px] max-[850px]:max-w-full"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        pointerStart.current = null;
      }}
    >
      {step > 0 && (
        <div
          className="absolute inset-y-0 left-0 w-1/2 bg-[color:var(--foreground)] shadow-[inset_-8px_0_12px_rgb(0_0_0_/_0.08)]"
          aria-label="Weiße Innenseite des Rückdeckels"
        />
      )}

      <div className="absolute inset-y-0 right-0 w-1/2 bg-[color:var(--foreground)] shadow-[2px_4px_8px_rgb(0_0_0_/_0.22)]" aria-hidden="true" />
      <div className="absolute inset-y-[1%] right-0 z-[1] w-1/2 bg-[color:var(--foreground)]" aria-hidden="true">
        <div className="absolute inset-[7%]">
          <Image src={rightPage.src} alt={rightPage.alt} fill sizes="(max-width: 850px) 44vw, 380px" className="object-contain" />
        </div>
      </div>

      {step >= 2 && (
        <BookLeaf
          front={{ src: "/placeholders/Natur2.jpg", alt: "Naturaufnahme mit einem Bären im Schnee" }}
          back={{ src: "/placeholders/City2.jpg", alt: "Blick über eine Stadt bis zur Küste" }}
          turned={step >= 3}
          zIndex={step >= 3 ? 30 : 10}
          onTurn={() => turnFromClick(step >= 3 ? "back" : "forward")}
        />
      )}

      {step >= 1 && (
        <BookLeaf
          front={{ src: "/placeholders/bookpage1.jpg", alt: "Erste Buchseite mit einer Person am Ufer" }}
          back={{ src: "/placeholders/Natur1.jpg", alt: "Bergkette über einem nebelverhangenen See" }}
          turned={step >= 2}
          zIndex={step >= 2 ? 20 : 10}
          onTurn={() => turnFromClick(step >= 2 ? "back" : "forward")}
        />
      )}

      <button
        type="button"
        className="absolute top-0 right-0 z-20 h-full w-1/2 touch-pan-y border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--foreground)]"
        style={{
          zIndex: step > 0 ? 5 : 20,
          transform: `rotateY(${step > 0 ? -180 : 0}deg)`,
          transformOrigin: "left center",
          transformStyle: "preserve-3d",
          transition: "transform 900ms cubic-bezier(.2,.72,.25,1)",
        }}
        onClick={() => turnFromClick(step > 0 ? "back" : "forward")}
        aria-label={step > 0 ? "Buchdeckel schließen" : "Buch öffnen"}
        aria-expanded={step > 0}
      >
        <span className="absolute inset-0 overflow-hidden bg-[var(--surface)] shadow-[0_12px_20px_rgb(0_0_0_/_0.24)] [backface-visibility:hidden]">
          <Image src="/kadeo.jpeg" alt="Cover des Fotobuchs KaDeO" fill sizes="(max-width: 850px) 44vw, 380px" className="object-cover" priority />
          <span className="absolute inset-y-0 left-0 w-[1.5%] bg-black/15" aria-hidden="true" />
        </span>
        <span className="absolute inset-0 border border-black/10 bg-[color:var(--foreground)] shadow-[inset_0_0_0_1px_rgb(0_0_0_/_0.05)] [transform:rotateY(180deg)] [backface-visibility:hidden]" aria-hidden="true" />
      </button>

      <span className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-40 w-px bg-black/10" aria-hidden="true" />
    </div>
  );
}
