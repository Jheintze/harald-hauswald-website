import Link from "next/link";
import styles from "../home.module.css";
import { SiteHeader } from "./site-header";

type PagePlaceholderProps = {
  title: string;
  description: string;
};

export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <main className={styles.page}>
      <SiteHeader />
      <section className={styles.placeholder} aria-labelledby="placeholder-title">
        <p className={styles.eyebrow}>Harald Hauswald · Berlin</p>
        <h1 className={styles.placeholderTitle} id="placeholder-title">
          {title}
        </h1>
        <p className={styles.placeholderDescription}>{description}</p>
        <Link className={styles.arrowLink} href="/">
          <span>Back to homepage</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  );
}
