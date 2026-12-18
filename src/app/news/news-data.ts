export type NewsEntry = {
  date: string;
  category: string;
  title: string;
  description: string;
  externalLink?: { label: string; href: string };
};

// Keep entries in the order they should appear, newest first.
export const news: NewsEntry[] = [
  {
    date: "28.10.2026",
    category: "Buchpremiere",
    title: "Harald Hauswald präsentiert „KaDeO“ bei Fotografiska Berlin",
    description: "Am 28. Oktober 2026 stellte Harald Hauswald seinen neuen Bildband „KaDeO – Kaufhaus des Ostens | Gesichter eingefangen“ bei Fotografiska Berlin vor. Im Gespräch gab er Einblicke in die Entstehung der Fotografien und erzählte die Geschichten hinter den Aufnahmen des historischen Kaufhauses und den Porträts aus Ost-Berlin.",
    externalLink: {
      label: "Veranstaltung bei Fotografiska",
      href: "https://berlin.fotografiska.com/de/events/harald-hauswald-kadeo-book-launch-and-signing",
    },
  },
  {
    date: "18.09.2026",
    category: "Ausstellung",
    title: "Berlin im Blick",
    description: "Ausgewählte Fotografien aus Berlin, gesehen über vier Jahrzehnte, kommen in einer Ausstellung zusammen.",
  },
  {
    date: "06.06.2026",
    category: "Gespräch",
    title: "Die Straßen erzählen",
    description: "Ein Abend mit Bildern und Gesprächen über die Menschen und Orte, die eine Stadt prägen.",
  },
  {
    date: "21.03.2026",
    category: "Einblick",
    title: "Hauswald im Buch",
    description: "Eine Auswahl an Fotografien und Publikationen ist im Lesesaal zu sehen.",
  },
  {
    date: "12.02.2026",
    category: "Einblick",
    title: "Blick ins Archiv",
    description: "Ein Einblick in ausgewählte Bildserien und ihre Entstehung.",
  },
];
