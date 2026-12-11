import Link from "next/link";
import styles from "../home.module.css";

const navigation = [
  { label: "Galerie", href: "/gallery" },
  { label: "Aktuelles", href: "/news" },
  { label: "Bücher", href: "/books" },
  { label: "Über", href: "/about" },
  { label: "Kontakt", href: "/contact" },
];

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link className={styles.wordmark} href="/" aria-label="Harald Hauswald — Startseite">
        <span>Harald</span>
        <span>Hauswald</span>
      </Link>
      <nav className={styles.navigation} aria-label="Hauptnavigation">
        {navigation.map((item) => (
          <Link key={item.label} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className={styles.language} aria-label="Sprachauswahl">
        <span aria-current="page">DE</span>
        <span className={styles.languageDivider}>/</span>
        <span>EN</span>
      </div>
    </header>
  );
}
