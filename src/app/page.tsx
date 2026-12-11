import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SiteHeader } from "./components/site-header";

const news = [
  {
    date: "18.09.2024",
      title: "Berlin im Blick",
    description:
      "Ausgewählte Fotografien aus Berlin, gesehen über vier Jahrzehnte, kommen in einer Ausstellung zusammen.",
    category: "Ausstellung",
  },
  {
    date: "06.06.2024",
    title: "Die Straßen erzählen",
    description:
      "Ein Abend mit Bildern und Gesprächen über die Menschen und Orte, die eine Stadt prägen.",
    category: "Gespräch",
  },
  {
    date: "21.03.2024",
    title: "Hauswald im Buch",
    description:
      "Eine Auswahl an Fotografien und Publikationen ist im Lesesaal zu sehen.",
    category: "Einblick",
  },
];

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="m-0 font-mono text-[10px] leading-[1.5] tracking-[0.075em] text-[color:var(--muted)] uppercase">
      {children}
    </p>
  );
}

function ArrowLink({
  children,
  href,
  className,
}: {
  children: ReactNode;
  href: string;
  className?: string;
}) {
  return (
    <Link
      className={`inline-flex w-fit items-center justify-between gap-[26px] border-b border-[#585856] pb-[9px] text-[12px] leading-[1.3] text-[color:var(--foreground)] ${className ?? ""}`}
      href={href}
    >
      <span>{children}</span>
      <span className="text-[color:var(--muted)] text-[14px]" aria-hidden="true">
        ↗
      </span>
    </Link>
  );
}

function NewsSection() {
  return (
    <section
      className="pt-[clamp(92px,12vw,176px)] pb-[clamp(96px,12vw,170px)] max-[650px]:pt-[82px] max-[650px]:pb-[90px]"
      id="news"
      aria-labelledby="news-title"
    >
      <div className="flex items-end justify-between gap-6 border-b border-[color:var(--border)] pb-[30px] max-[650px]:pb-[23px]">
        <div>
          <SectionEyebrow>Aus dem Archiv</SectionEyebrow>
          <h2
            className="mt-[13px] mb-0 ml-[-0.04em] text-[clamp(42px,5.5vw,76px)] leading-[0.95] font-[430] tracking-[-0.075em] max-[650px]:text-[52px]"
            id="news-title"
          >
            Aktuelles
          </h2>
        </div>
        <ArrowLink href="/news" className="mb-[5px] max-[650px]:gap-3 max-[650px]:text-[11px]">
          Alle Neuigkeiten
        </ArrowLink>
      </div>
      <div className="border-b border-[color:var(--border)]" id="news-list">
        {news.map((item, index) => (
          <article
            className="grid min-h-[166px] grid-cols-[44px_minmax(112px,0.55fr)_minmax(0,1.8fr)_28px] items-center gap-[clamp(18px,3vw,46px)] border-b border-[color:var(--border)] py-[25px] last:border-b-0 max-[650px]:min-h-0 max-[650px]:grid-cols-[29px_1fr_20px] max-[650px]:gap-x-[15px] max-[650px]:gap-y-[10px] max-[650px]:py-[22px] max-[650px]:pb-6"
            key={item.title}
          >
            <span className="font-mono text-[9px] leading-[1.5] tracking-[0.035em] text-[color:var(--muted)] max-[650px]:col-[1] max-[650px]:row-[1]">
              0{index + 1}
            </span>
            <time
              className="self-center font-mono text-[10px] leading-[1.5] tracking-[0.035em] text-[color:var(--muted)] max-[650px]:col-[2] max-[650px]:row-[1] max-[650px]:justify-self-start"
              dateTime={item.date.split(".").reverse().join("-")}
            >
              {item.date}
            </time>
            <div className="max-[650px]:col-[2] max-[650px]:row-[2]">
              <p className="mt-0 mb-2 font-mono text-[9px] leading-[1.5] tracking-[0.07em] text-[color:var(--muted)] uppercase">
                {item.category}
              </p>
              <h3 className="m-0 text-[clamp(19px,2.2vw,28px)] leading-[1.2] font-[430] tracking-[-0.045em] max-[650px]:text-[21px]">
                {item.title}
              </h3>
              <p className="mt-[9px] mb-0 max-w-[530px] text-[12px] leading-[1.65] text-[#9d9d99] max-[650px]:text-[11px]">
                {item.description}
              </p>
            </div>
            <span
              className="justify-self-end font-mono text-[14px] leading-[1.5] tracking-[0.035em] text-[#b6b6b2] max-[650px]:col-[3] max-[650px]:row-[1]"
              aria-hidden="true"
            >
              ↗
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}

function FeaturedBook() {
  return (
    <section
      className="grid min-h-[570px] grid-cols-[minmax(0,1fr)_minmax(250px,0.8fr)_28px] items-center gap-[clamp(34px,8vw,126px)] bg-[var(--surface)] px-[clamp(24px,6.5vw,100px)] py-[clamp(46px,7vw,100px)] max-[900px]:grid-cols-[minmax(0,1fr)_minmax(210px,0.8fr)] max-[900px]:gap-12 max-[650px]:mx-[-20px] max-[650px]:flex max-[650px]:flex-col max-[650px]:items-stretch max-[650px]:gap-[39px] max-[650px]:px-5 max-[650px]:pt-[58px] max-[650px]:pb-[52px]"
      id="books"
      aria-labelledby="book-section-title"
    >
      <div className="max-w-[410px]">
        <SectionEyebrow>Aus dem Bücherregal</SectionEyebrow>
        <h2
          className="mt-[26px] mb-0 ml-[-0.04em] text-[clamp(39px,5.15vw,68px)] leading-[1.02] font-[430] tracking-[-0.075em] max-[650px]:text-[50px]"
          id="book-section-title"
        >
          Fotografie
          <br />
          als Zeitzeugin.
        </h2>
        <p className="mt-[25px] mb-[29px] max-w-[340px] text-[13px] leading-[1.8] text-[#aaa9a6] max-[650px]:mt-[20px] max-[650px]:mb-6">
          Bilder halten den Blick auf die Welt offen. Eine Auswahl an Büchern, Editionen und gedruckten Arbeiten.
        </p>
        <ArrowLink href="/books">Bücher entdecken</ArrowLink>
      </div>
      <figure className="m-0 min-w-0 max-[650px]:w-[min(80%,340px)] max-[650px]:self-center">
        <div className="relative aspect-[0.79] w-full bg-[#090909]">
          <Image
            src="/placeholders/book.jpg"
            alt="Schwarz-Weiß-Aufnahme einer Vintage-Kamera als Platzhalter für ein Buchcover"
            fill
            sizes="(max-width: 720px) 72vw, 310px"
            className="grayscale object-cover"
          />
        </div>
        <figcaption className="flex items-start justify-between gap-3 pt-[15px]">
          <div>
            <span className="font-mono text-[9px] leading-[1.5] tracking-[0.035em] text-[color:var(--muted)]">
              Ausgewählte Publikation
            </span>
            <h3 className="mt-[5px] mb-0 text-[14px] font-[450] tracking-[-0.025em]" id="book-title">
              Berlin, gesehen
            </h3>
          </div>
          <span className="pt-[14px] text-right font-mono text-[9px] leading-[1.5] tracking-[0.035em] text-[color:var(--muted)]">
            Ein Fotoband
          </span>
        </figcaption>
      </figure>
      <div
        className="flex flex-col items-end justify-between self-stretch py-[3px] font-mono text-[9px] tracking-[0.04em] text-[color:var(--muted)] [writing-mode:vertical-rl] max-[900px]:hidden"
        aria-hidden="true"
      >
        <span>Ausgewählte Arbeiten</span>
        <span>01 / 03</span>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="pt-[clamp(72px,10vw,132px)]" id="contact">
      <div className="grid grid-cols-[1fr_1fr_auto] items-end gap-6 pb-[55px] max-[650px]:grid-cols-[1fr_auto] max-[650px]:items-center max-[650px]:gap-x-[10px] max-[650px]:gap-y-[17px] max-[650px]:pb-[38px]">
        <Link
          className="w-fit text-[clamp(30px,4.4vw,58px)] leading-none font-[430] tracking-[-0.075em] max-[650px]:col-span-2 max-[650px]:text-[38px]"
          href="/"
        >
          Harald Hauswald
        </Link>
        <p className="m-0 mb-1 text-[12px] text-[color:var(--muted)] max-[650px]:col-[1] max-[650px]:text-[11px]">
          Fotograf · Berlin
        </p>
        <Link
          className="flex items-center gap-[25px] border-b border-[#585856] pb-[9px] text-[12px] max-[650px]:col-[2] max-[650px]:row-[2] max-[650px]:gap-[14px] max-[650px]:text-[11px]"
          href="/contact"
        >
          Kontakt aufnehmen <span className="text-[color:var(--muted)]" aria-hidden="true">↗</span>
        </Link>
      </div>
      <div className="grid min-h-16 grid-cols-[1fr_auto_1fr] items-center gap-5 border-t border-[color:var(--border)] font-mono text-[9px] text-[color:var(--muted)] max-[650px]:grid-cols-[1fr_auto] max-[650px]:gap-[15px] max-[650px]:py-[19px] max-[650px]:leading-[1.6]">
        <span>© Harald Hauswald {new Date().getFullYear()}</span>
        <div className="flex items-center gap-[23px] max-[650px]:col-span-2 max-[650px]:row-[2] max-[650px]:gap-5">
          <Link href="/contact">Kontakt</Link>
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
        </div>
        <span className="justify-self-end max-[650px]:col-[2] max-[650px]:row-[1]">
          Berlin · Deutschland
        </span>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="mx-auto w-[min(100%,1720px)] px-[clamp(22px,5.2vw,88px)] max-[650px]:px-5" id="top">
      <SiteHeader />
      <section
        className="relative grid min-h-[min(760px,calc(100svh-104px))] grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] items-stretch border-b border-[color:var(--border)] pt-[clamp(42px,6.4vw,100px)] pb-[74px] max-[900px]:min-h-[620px] max-[900px]:grid-cols-[0.88fr_1.12fr] max-[900px]:pt-[54px] max-[650px]:flex max-[650px]:flex-col max-[650px]:pt-[42px] max-[650px]:pb-14"
        id="works"
        aria-labelledby="hero-title"
      >
        <div
          className="relative flex min-h-[540px] flex-col items-start justify-center py-5 pr-7 pb-[68px] max-[900px]:min-h-[485px] max-[650px]:min-h-0 max-[650px]:px-0 max-[650px]:pt-0 max-[650px]:pb-[34px]"
          id="about"
        >
          <SectionEyebrow>Fotograf · Berlin</SectionEyebrow>
          <h1
            className="mt-7 mb-0 ml-[-0.07em] text-[clamp(72px,8.45vw,138px)] leading-[0.83] font-[450] tracking-[-0.095em] max-[900px]:text-[clamp(65px,9vw,92px)] max-[650px]:mt-[21px] max-[650px]:text-[clamp(68px,17vw,108px)] min-[1500px]:text-[138px]"
            id="hero-title"
          >
            Harald
            <br />
            Hauswald<span className="text-[#92928e]">.</span>
          </h1>
          <p className="mt-[34px] mb-0 max-w-[280px] text-[14px] leading-[1.7] text-[#aaa9a6] max-[650px]:mt-[22px] max-[650px]:text-[13px]">
            Ein Leben in Bildern. Berlin, seine Menschen und die Augenblicke dazwischen.
          </p>
          <ArrowLink
            href="/gallery"
            className="mt-[30px] max-[650px]:mt-5"
          >
            Galerie entdecken
          </ArrowLink>
          <span
            className="absolute bottom-1 left-0 font-mono text-[9px] tracking-[0.06em] text-[color:var(--muted)] max-[650px]:hidden"
            aria-hidden="true"
          >
            52°31′ N&nbsp;&nbsp; 13°24′ E
          </span>
        </div>
        <figure className="relative min-h-[520px] min-w-0 self-stretch bg-[var(--surface)] max-[900px]:min-h-[475px] max-[650px]:aspect-[0.82] max-[650px]:min-h-0 max-[650px]:w-full">
          <Image
            src="/placeholders/hero.jpg"
            alt="Blick zwischen den geschwungenen Fassaden eines monumentalen Gebäudes nach oben"
            fill
            priority
            sizes="(max-width: 720px) 100vw, 62vw"
            className="grayscale object-cover [object-position:center_53%]"
          />
          <figcaption className="absolute inset-x-0 bottom-0 flex justify-between gap-5 bg-[rgb(17_17_17/78%)] px-4 py-[15px] font-mono text-[9px] tracking-[0.02em] text-[#d0d0ce] max-[650px]:p-3 max-[650px]:text-[8px]">
            <span>Berlin, Blick nach oben</span>
            <span>Fotografische Studie&nbsp; / &nbsp;01</span>
          </figcaption>
        </figure>
        <div
          className="absolute right-0 bottom-[23px] flex gap-6 font-mono text-[9px] tracking-[0.035em] text-[color:var(--muted)] max-[650px]:hidden"
          aria-hidden="true"
        >
          <span>Unabhängiger Fotograf</span>
          <span>Berlin · Deutschland</span>
        </div>
      </section>
      <NewsSection />
      <FeaturedBook />
      <Footer />
    </main>
  );
}
