export type GalleryImage = {
  src: string;
  alt: string;
};

export type GallerySeries = {
  slug: string;
  title: string;
  coverImage: GalleryImage;
  images: GalleryImage[];
};

export type GalleryCategory = {
  slug: string;
  title: string;
  series: GallerySeries[];
};

export const galleryCategories: GalleryCategory[] = [
  {
    slug: "stadt",
    title: "Stadt",
    series: [
      {
        slug: "berlin",
        title: "Berlin",
        coverImage: {
          src: "/placeholders/City1.jpg",
          alt: "Belebte Straße bei Nacht mit hell erleuchteten Reklametafeln",
        },
        images: [
          {
            src: "/placeholders/City1.jpg",
            alt: "Belebte Straße bei Nacht mit hell erleuchteten Reklametafeln",
          },
          {
            src: "/placeholders/City2.jpg",
            alt: "Blick über eine dicht bebaute Stadt bis zur Küste",
          },
          {
            src: "/placeholders/City3.jpg",
            alt: "Schmale Gasse zwischen hohen Backsteinhäusern",
          },
        ],
      },
      {
        slug: "berlin-zwei",
        title: "Berlin II",
        coverImage: {
          src: "/placeholders/City2.jpg",
          alt: "Blick über eine dicht bebaute Stadt bis zur Küste",
        },
        images: [
          {
            src: "/placeholders/City1.jpg",
            alt: "Belebte Straße bei Nacht mit hell erleuchteten Reklametafeln",
          },
          {
            src: "/placeholders/City2.jpg",
            alt: "Blick über eine dicht bebaute Stadt bis zur Küste",
          },
          {
            src: "/placeholders/City3.jpg",
            alt: "Schmale Gasse zwischen hohen Backsteinhäusern",
          },
        ],
      },
      {
        slug: "berlin-drei",
        title: "Berlin III",
        coverImage: {
          src: "/placeholders/City3.jpg",
          alt: "Schmale Gasse zwischen hohen Backsteinhäusern",
        },
        images: [
          {
            src: "/placeholders/City1.jpg",
            alt: "Belebte Straße bei Nacht mit hell erleuchteten Reklametafeln",
          },
          {
            src: "/placeholders/City2.jpg",
            alt: "Blick über eine dicht bebaute Stadt bis zur Küste",
          },
          {
            src: "/placeholders/City3.jpg",
            alt: "Schmale Gasse zwischen hohen Backsteinhäusern",
          },
        ],
      },
    ],
  },
  {
    slug: "natur",
    title: "Natur",
    series: [
      {
        slug: "landschaften",
        title: "Landschaften",
        coverImage: {
          src: "/placeholders/Natur1.jpg",
          alt: "Bergkette über einem nebelverhangenen See",
        },
        images: [
          {
            src: "/placeholders/Natur1.jpg",
            alt: "Bergkette über einem nebelverhangenen See",
          },
          {
            src: "/placeholders/Natur2.jpg",
            alt: "Nahaufnahme eines Bären mit Schneeflocken im Fell",
          },
          {
            src: "/placeholders/Natur3.jpg",
            alt: "Person in einem Kanu auf einem stillen Waldsee",
          },
        ],
      },
    ],
  },
  {
    slug: "weitere-arbeiten",
    title: "Weitere Arbeiten",
    series: [
      {
        slug: "arbeiten",
        title: "Arbeiten",
        coverImage: {
          src: "/placeholders/Random1.jpg",
          alt: "Laptop und aufgeschlagenes Notizbuch auf einem Holztisch",
        },
        images: [
          {
            src: "/placeholders/Random1.jpg",
            alt: "Laptop und aufgeschlagenes Notizbuch auf einem Holztisch",
          },
          {
            src: "/placeholders/Random2.jpg",
            alt: "Tasse Kaffee und Belege auf einem Tisch",
          },
          {
            src: "/placeholders/Random3.jpg",
            alt: "Schale mit Müsli und Früchten",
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
