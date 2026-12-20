export type GalleryImage = {
  src: string;
  alt: string;
  altEn: string;
};

export type GallerySeries = {
  slug: string;
  title: string;
  titleEn: string;
  coverImage: GalleryImage;
  images: GalleryImage[];
};

export type GalleryCategory = {
  slug: string;
  title: string;
  titleEn: string;
  series: GallerySeries[];
};

export const galleryCategories: GalleryCategory[] = [
  {
    slug: "stadt",
    title: "Stadt",
        titleEn: "City",
    series: [
      {
        slug: "berlin",
        title: "Berlin",
        titleEn: "Berlin",
        coverImage: {
          src: "/placeholders/City1.jpg",
          alt: "Belebte Straße bei Nacht mit hell erleuchteten Reklametafeln",
          altEn: "Busy street at night with brightly lit advertising signs",
        },
        images: [
          {
            src: "/placeholders/City1.jpg",
            alt: "Belebte Straße bei Nacht mit hell erleuchteten Reklametafeln",
          altEn: "Busy street at night with brightly lit advertising signs",
          },
          {
            src: "/placeholders/City2.jpg",
            alt: "Blick über eine dicht bebaute Stadt bis zur Küste",
          altEn: "View across a densely built city towards the coast",
          },
          {
            src: "/placeholders/City3.jpg",
            alt: "Schmale Gasse zwischen hohen Backsteinhäusern",
          altEn: "Narrow alley between tall brick buildings",
          },
        ],
      },
      {
        slug: "berlin-zwei",
        title: "Berlin II",
        titleEn: "Berlin II",
        coverImage: {
          src: "/placeholders/City2.jpg",
          alt: "Blick über eine dicht bebaute Stadt bis zur Küste",
          altEn: "View across a densely built city towards the coast",
        },
        images: [
          {
            src: "/placeholders/City1.jpg",
            alt: "Belebte Straße bei Nacht mit hell erleuchteten Reklametafeln",
          altEn: "Busy street at night with brightly lit advertising signs",
          },
          {
            src: "/placeholders/City2.jpg",
            alt: "Blick über eine dicht bebaute Stadt bis zur Küste",
          altEn: "View across a densely built city towards the coast",
          },
          {
            src: "/placeholders/City3.jpg",
            alt: "Schmale Gasse zwischen hohen Backsteinhäusern",
          altEn: "Narrow alley between tall brick buildings",
          },
        ],
      },
      {
        slug: "berlin-drei",
        title: "Berlin III",
        titleEn: "Berlin III",
        coverImage: {
          src: "/placeholders/City3.jpg",
          alt: "Schmale Gasse zwischen hohen Backsteinhäusern",
          altEn: "Narrow alley between tall brick buildings",
        },
        images: [
          {
            src: "/placeholders/City1.jpg",
            alt: "Belebte Straße bei Nacht mit hell erleuchteten Reklametafeln",
          altEn: "Busy street at night with brightly lit advertising signs",
          },
          {
            src: "/placeholders/City2.jpg",
            alt: "Blick über eine dicht bebaute Stadt bis zur Küste",
          altEn: "View across a densely built city towards the coast",
          },
          {
            src: "/placeholders/City3.jpg",
            alt: "Schmale Gasse zwischen hohen Backsteinhäusern",
          altEn: "Narrow alley between tall brick buildings",
          },
        ],
      },
    ],
  },
  {
    slug: "natur",
    title: "Natur",
        titleEn: "Nature",
    series: [
      {
        slug: "landschaften",
        title: "Landschaften",
        titleEn: "Landscapes",
        coverImage: {
          src: "/placeholders/Natur1.jpg",
          alt: "Bergkette über einem nebelverhangenen See",
          altEn: "Mountain range above a mist-covered lake",
        },
        images: [
          {
            src: "/placeholders/Natur1.jpg",
            alt: "Bergkette über einem nebelverhangenen See",
          altEn: "Mountain range above a mist-covered lake",
          },
          {
            src: "/placeholders/Natur2.jpg",
            alt: "Nahaufnahme eines Bären mit Schneeflocken im Fell",
          altEn: "Close-up of a bear with snowflakes in its fur",
          },
          {
            src: "/placeholders/Natur3.jpg",
            alt: "Person in einem Kanu auf einem stillen Waldsee",
          altEn: "Person in a canoe on a quiet forest lake",
          },
        ],
      },
    ],
  },
  {
    slug: "weitere-arbeiten",
    title: "Weitere Arbeiten",
        titleEn: "Other works",
    series: [
      {
        slug: "arbeiten",
        title: "Arbeiten",
        titleEn: "Works",
        coverImage: {
          src: "/placeholders/Random1.jpg",
          alt: "Laptop und aufgeschlagenes Notizbuch auf einem Holztisch",
          altEn: "Laptop and open notebook on a wooden table",
        },
        images: [
          {
            src: "/placeholders/Random1.jpg",
            alt: "Laptop und aufgeschlagenes Notizbuch auf einem Holztisch",
          altEn: "Laptop and open notebook on a wooden table",
          },
          {
            src: "/placeholders/Random2.jpg",
            alt: "Tasse Kaffee und Belege auf einem Tisch",
          altEn: "Cup of coffee and receipts on a table",
          },
          {
            src: "/placeholders/Random3.jpg",
            alt: "Schale mit Müsli und Früchten",
          altEn: "Bowl of cereal and fruit",
          },
        ],
      },
    ],
  },
];

export function findGallerySeries(categorySlug: string, seriesSlug: string) {
  const category = galleryCategories.find((item) => item.slug === categorySlug);
  const series = category?.series.find((item) => item.slug === seriesSlug);

  return category && series ? { category, series } : undefined;
}
