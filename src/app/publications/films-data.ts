export type FilmEntry = {
  image: string;
  title: string;
  year: string;
};

export const films: FilmEntry[] = [
  { image: "/films/1.jpg", title: "Foto: Ostkreuz", year: "2014" },
  { image: "/films/2.png", title: "Zwischen Liebe und Zorn - Harald Hauswald, Fotograf", year: "2011" },
  { image: "/films/3.png", title: "Radfahrer - Die Überwachung des Fotografen\nHarald Hauswald durch die Stasi", year: "2009" },
];
