export type NewsEntry = { date: string; category: string; title: string; description: string; externalLink?: { label: string; href: string }; en: { category: string; title: string; description: string; externalLabel?: string } };

// Newest first.
export const news: NewsEntry[] = [
  {
    "date": "28.10.2026",
    "category": "Buchpremiere",
    "title": "Harald Hauswald präsentiert „KaDeO“ bei Fotografiska Berlin",
    "description": "Am 28. Oktober 2026 stellte Harald Hauswald seinen neuen Bildband „KaDeO – Kaufhaus des Ostens | Gesichter eingefangen“ bei Fotografiska Berlin vor. Im Gespräch gab er Einblicke in die Entstehung der Fotografien und erzählte die Geschichten hinter den Aufnahmen des historischen Kaufhauses und den Porträts aus Ost-Berlin.",
    "externalLink": {
      "label": "Veranstaltung bei Fotografiska",
      "href": "https://berlin.fotografiska.com/de/events/harald-hauswald-kadeo-book-launch-and-signing"
    },
    "en": {
      "category": "Book launch",
      "title": "Harald Hauswald presents “KaDeO” at Fotografiska Berlin",
      "description": "On 28 October 2026, Harald Hauswald presented his new photobook “KaDeO – Kaufhaus des Ostens | Gesichter eingefangen” at Fotografiska Berlin. In conversation, he offered insights into the making of the photographs and shared the stories behind the images of the historic department store and the portraits from East Berlin.",
      "externalLabel": "Event at Fotografiska"
    }
  },
  {
    "date": "18.09.2026",
    "category": "Ausstellung",
    "title": "Berlin im Blick",
    "description": "Ausgewählte Fotografien aus Berlin, gesehen über vier Jahrzehnte, kommen in einer Ausstellung zusammen.",
    "en": {
      "category": "Exhibition",
      "title": "Berlin in focus",
      "description": "An exhibition brings together selected photographs of Berlin, seen across four decades."
    }
  },
  {
    "date": "06.06.2026",
    "category": "Gespräch",
    "title": "Die Straßen erzählen",
    "description": "Ein Abend mit Bildern und Gesprächen über die Menschen und Orte, die eine Stadt prägen.",
    "en": {
      "category": "Conversation",
      "title": "The streets tell their stories",
      "description": "An evening of images and conversation about the people and places that shape a city."
    }
  },
  {
    "date": "21.03.2026",
    "category": "Einblick",
    "title": "Hauswald im Buch",
    "description": "Eine Auswahl an Fotografien und Publikationen ist im Lesesaal zu sehen.",
    "en": {
      "category": "Insight",
      "title": "Hauswald in print",
      "description": "A selection of photographs and publications is on view in the reading room."
    }
  },
  {
    "date": "12.02.2026",
    "category": "Einblick",
    "title": "Blick ins Archiv",
    "description": "Ein Einblick in ausgewählte Bildserien und ihre Entstehung.",
    "en": {
      "category": "Insight",
      "title": "A look inside the archive",
      "description": "An insight into selected photographic series and how they came into being."
    }
  }
];
