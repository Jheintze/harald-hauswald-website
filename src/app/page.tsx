import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./home.module.css";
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
  return <p className={styles.eyebrow}>{children}</p>;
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
    <Link className={`${styles.arrowLink} ${className ?? ""}`} href={href}>
      <span>{children}</span>
      <span aria-hidden="true">↗</span>
    </Link>
  );
}

function NewsSection() {
  return (
    <section className={styles.newsSection} id="news" aria-labelledby="news-title">
      <div className={styles.sectionHeading}>
        <div>
          <SectionEyebrow>Aus dem Archiv</SectionEyebrow>
          <h2 className={styles.sectionTitle} id="news-title">
            Aktuelles
          </h2>
        </div>
        <ArrowLink href="/news">Alle Neuigkeiten</ArrowLink>
      </div>
      <div className={styles.newsList} id="news-list">
        {news.map((item, index) => (
          <article className={styles.newsItem} key={item.title}>
            <span className={styles.newsIndex}>0{index + 1}</span>
            <time className={styles.newsDate} dateTime={item.date.split(".").reverse().join("-")}>
              {item.date}
            </time>
            <div className={styles.newsCopy}>
              <p className={styles.newsCategory}>{item.category}</p>
              <h3>{item.title}</h3>
              <p className={styles.newsDescription}>{item.description}</p>
            </div>
            <span className={styles.newsArrow} aria-hidden="true">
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
    <section className={styles.bookSection} id="books" aria-labelledby="book-section-title">
      <div className={styles.bookIntro}>
        <SectionEyebrow>Aus dem Bücherregal</SectionEyebrow>
        <h2 className={styles.sectionTitle} id="book-section-title">
          Fotografie
          <br />
          als Zeitzeugin.
        </h2>
        <p className={styles.bookNote}>
          Bilder halten den Blick auf die Welt offen. Eine Auswahl an Büchern, Editionen und gedruckten Arbeiten.
        </p>
        <ArrowLink href="/books">Bücher entdecken</ArrowLink>
      </div>
      <figure className={styles.bookFigure}>
        <div className={styles.bookImageWrap}>
          <Image
            src="/placeholders/book.jpg"
            alt="Schwarz-Weiß-Aufnahme einer Vintage-Kamera als Platzhalter für ein Buchcover"
            fill
            sizes="(max-width: 720px) 72vw, 310px"
            className={styles.bookImage}
          />
        </div>
        <figcaption className={styles.bookCaption}>
          <div>
            <span className={styles.captionLabel}>Ausgewählte Publikation</span>
            <h3 id="book-title">Berlin, gesehen</h3>
          </div>
          <span className={styles.captionYear}>Ein Fotoband</span>
        </figcaption>
      </figure>
      <div className={styles.bookAside} aria-hidden="true">
        <span>Ausgewählte Arbeiten</span>
        <span>01 / 03</span>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.footerTop}>
        <Link className={styles.footerName} href="/">
          Harald Hauswald
        </Link>
        <p>Fotograf · Berlin</p>
        <Link className={styles.contactLink} href="/contact">
          Kontakt aufnehmen <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <div className={styles.footerBottom}>
        <span>© Harald Hauswald {new Date().getFullYear()}</span>
        <div className={styles.legalLinks}>
          <Link href="/contact">Kontakt</Link>
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
        </div>
        <span className={styles.footerCredit}>Berlin · Deutschland</span>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className={styles.page} id="top">
      <SiteHeader />
      <section className={styles.hero} id="works" aria-labelledby="hero-title">
        <div className={styles.heroCopy} id="about">
          <SectionEyebrow>Fotograf · Berlin</SectionEyebrow>
          <h1 id="hero-title">
            Harald
            <br />
            Hauswald<span className={styles.titlePeriod}>.</span>
          </h1>
          <p className={styles.heroDescription}>
            Ein Leben in Bildern. Berlin, seine Menschen und die Augenblicke dazwischen.
          </p>
          <ArrowLink href="/gallery" className={styles.heroLink}>
            Galerie entdecken
          </ArrowLink>
          <span className={styles.heroIndex} aria-hidden="true">
            52°31′ N&nbsp;&nbsp; 13°24′ E
          </span>
        </div>
        <figure className={styles.heroFigure}>
          <Image
            src="/placeholders/hero.jpg"
            alt="Blick zwischen den geschwungenen Fassaden eines monumentalen Gebäudes nach oben"
            fill
            priority
            sizes="(max-width: 720px) 100vw, 62vw"
            className={styles.heroImage}
          />
          <figcaption className={styles.heroCaption}>
            <span>Berlin, Blick nach oben</span>
            <span>Fotografische Studie&nbsp; / &nbsp;01</span>
          </figcaption>
        </figure>
        <div className={styles.heroRail} aria-hidden="true">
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
