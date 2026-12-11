import Link from "next/link";
import styles from "../home.module.css";

const navigation = [
  { label: "Works", href: "/works" },
  { label: "News", href: "/news" },
  { label: "Books", href: "/books" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link className={styles.wordmark} href="/" aria-label="Harald Hauswald — home">
        <span>Harald</span>
        <span>Hauswald</span>
      </Link>
      <nav className={styles.navigation} aria-label="Main navigation">
        {navigation.map((item) => (
          <Link key={item.label} href={item.href}>
            {item.label}
          </Link>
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
