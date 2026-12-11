import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./home.module.css";

const navigation = [
  { label: "Works", href: "#works" },
  { label: "News", href: "#news" },
  { label: "Books", href: "#books" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const news = [
  {
    date: "18.09.2024",
    title: "A city in quiet observation",
    description:
      "Selected photographs from Berlin, seen across four decades, come together in a new exhibition.",
    category: "Exhibition",
  },
  {
    date: "06.06.2024",
    title: "The streets remember",
    description:
      "An evening of conversation and images on the people and places that shape a city.",
    category: "Talk",
  },
  {
    date: "21.03.2024",
    title: "Hauswald in print",
    description:
      "A selection of photographs and publications is now on view in the reading room.",
    category: "Journal",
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
    <a className={`${styles.arrowLink} ${className ?? ""}`} href={href}>
      <span>{children}</span>
      <span aria-hidden="true">↗</span>
    </a>
  );
}

function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.wordmark} href="#top" aria-label="Harald Hauswald — home">
        <span>Harald</span>
        <span>Hauswald</span>
      </a>
      <nav className={styles.navigation} aria-label="Main navigation">
        {navigation.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <div className={styles.language} aria-label="Language">
        <span aria-current="page">DE</span>
        <span className={styles.languageDivider}>/</span>
        <span>EN</span>
      </div>
    </header>
  );
}

function NewsSection() {
  return (
    <section className={styles.newsSection} id="news" aria-labelledby="news-title">
      <div className={styles.sectionHeading}>
        <div>
          <SectionEyebrow>Notes from the archive</SectionEyebrow>
          <h2 className={styles.sectionTitle} id="news-title">
            News
          </h2>
        </div>
        <ArrowLink href="#news-list">All news</ArrowLink>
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
        <SectionEyebrow>From the bookshelf</SectionEyebrow>
        <h2 className={styles.sectionTitle} id="book-section-title">
          The photograph
          <br />
          as a witness.
        </h2>
        <p className={styles.bookNote}>
          Images hold a place open for looking. A small selection of books, editions and printed work.
        </p>
        <ArrowLink href="#book-title">Explore books</ArrowLink>
      </div>
      <figure className={styles.bookFigure}>
        <div className={styles.bookImageWrap}>
          <Image
            src="/placeholders/book.jpg"
            alt="A black and white photograph of a vintage camera, used as a placeholder book cover"
            fill
            sizes="(max-width: 720px) 72vw, 310px"
            className={styles.bookImage}
          />
        </div>
        <figcaption className={styles.bookCaption}>
          <div>
            <span className={styles.captionLabel}>Featured publication</span>
            <h3 id="book-title">Berlin, gesehen</h3>
          </div>
          <span className={styles.captionYear}>A photo book</span>
        </figcaption>
      </figure>
      <div className={styles.bookAside} aria-hidden="true">
        <span>Selected works</span>
        <span>01 / 03</span>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.footerTop}>
        <a className={styles.footerName} href="#top">
          Harald Hauswald
        </a>
        <p>Photographer · Berlin</p>
        <a className={styles.contactLink} href="mailto:kontakt@example.com">
          Get in touch <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className={styles.footerBottom}>
        <span>© Harald Hauswald {new Date().getFullYear()}</span>
        <div className={styles.legalLinks}>
          <a href="#contact">Contact</a>
          <a href="#imprint">Impressum</a>
          <a href="#privacy">Privacy</a>
        </div>
        <span className={styles.footerCredit}>Berlin, Germany</span>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className={styles.page} id="top">
      <Header />
      <section className={styles.hero} id="works" aria-labelledby="hero-title">
        <div className={styles.heroCopy} id="about">
          <SectionEyebrow>Photographer · Berlin</SectionEyebrow>
          <h1 id="hero-title">
            Harald
            <br />
            Hauswald<span className={styles.titlePeriod}>.</span>
          </h1>
          <p className={styles.heroDescription}>
            A life in pictures. Berlin, its people and the moments in between.
          </p>
          <ArrowLink href="#news" className={styles.heroLink}>
            Explore works
          </ArrowLink>
          <span className={styles.heroIndex} aria-hidden="true">
            52°31′ N&nbsp;&nbsp; 13°24′ E
          </span>
        </div>
        <figure className={styles.heroFigure}>
          <Image
            src="/placeholders/hero.jpg"
            alt="Looking up between two curved façades of a monumental building"
            fill
            priority
            sizes="(max-width: 720px) 100vw, 62vw"
            className={styles.heroImage}
          />
          <figcaption className={styles.heroCaption}>
            <span>Berlin, looking up</span>
            <span>Photographic study&nbsp; / &nbsp;01</span>
          </figcaption>
        </figure>
        <div className={styles.heroRail} aria-hidden="true">
          <span>Independent photographer</span>
          <span>Berlin · Germany</span>
        </div>
      </section>
      <NewsSection />
      <FeaturedBook />
      <Footer />
    </main>
  );
}
