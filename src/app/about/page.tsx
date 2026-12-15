import Image from "next/image";
import type { ReactNode } from "react";

const biography = [
  {
    title: "Aufarbeitung Archiv",
    text: "Abschluss der Sichtung von 7500 Filmen und Anfertigung von 6000 Feinscans",
    year: "2021",
  },
  {
    title: "Plakatausstellung „Voll der Osten“",
    text: "Zeitzeugenreisen",
    year: "2018",
  },
  {
    title: "Aufarbeitung Archiv",
    text: "Beginn der Aufarbeitung des Archivs, ca. 230.000 Einzelbilder",
    year: "2018",
  },
  {
    title: "Verschiedene Anfragen",
    text: "Buchpremieren, Ausstellungen, Zeitzeuge bei verschiedenen Veranstaltungen",
    year: "Seit 2014",
  },
  {
    title: "Lehrtätigkeit",
    text: "An der Kunsthochschule Weißensee",
    year: "2012–2013",
  },
  {
    title: "Reportagereise",
    text: "Nach China",
    year: "2007–2008",
  },
  {
    title: "Ausschreibung der Bundeszentrale für Politische Bildung",
    text: "Projekt: Porträt ausgewählter neuer EU-Beitrittsländer, 5-monatige Reportagereise",
    year: "2004",
  },
  {
    title: "Reportagereise",
    text: "Nach England",
    year: "1994",
  },
  {
    title: "Reportagereisen",
    text: "Nach Marokko, Ägypten, Kenia, Dominikanische Republik, Sibirien",
    year: "1991",
  },
  {
    title: "Gründungsmitglied",
    text: "OSTKREUZ Agentur der Fotografen",
    year: "1990",
  },
  {
    title: "Reportagereisen",
    text: "Nach Frankreich, Italien, Schweiz, England",
    year: "1990",
  },
  {
    title: "Reportagereise",
    text: "In die Türkei",
    year: "1989",
  },
  {
    title: "Aufnahme in den „Verband Bildender Künstler der DDR“",
    text: "Beginn der freiberuflichen Tätigkeit",
    year: "1989",
  },
  {
    title: "Reise nach Süddeutschland und West-Berlin",
    text: "",
    year: "1988",
  },
  {
    title: "Fotograf in der Stephanus-Stiftung",
    text: "",
    year: "1981–1989",
  },
  {
    title: "Veröffentlichungen",
    text: "In zahlreichen Magazinen der BRD und DDR",
    year: "1981–1989",
  },
  {
    title: "Verschiedene Berufe",
    text: "Telegrammbote, Heizer, Restaurator, Laborant am Deutschen Theater, Laborant bei VEB Dienstleistung Pankow",
    year: "1978–1981",
  },
  {
    title: "Umzug nach Ost-Berlin",
    text: "",
    year: "1978",
  },
  {
    title: "Arbeit als Rocktechniker",
    text: "In Dresden",
    year: "1977",
  },
  {
    title: "Gesellenprüfung als Fotograf",
    text: "",
    year: "1976",
  },
  {
    title: "Ungelernter Fotograf",
    text: "An der TU Dresden",
    year: "1974",
  },
  {
    title: "Armeedienst",
    text: "In Halle",
    year: "1973–1974",
  },
  {
    title: "Arbeit als Rocktechniker",
    text: "In Leipzig",
    year: "1972–1973",
  },
  {
    title: "Verschiedene Arbeiten",
    text: "Industrieanstreicher, Aufzugmonteur, Gerüstbauer",
    year: "1971–1972",
  },
  {
    title: "Abbruch der Ausbildung",
    text: "",
    year: "1971",
  },
  {
    title: "Beginn einer Fotografenlehre",
    text: "",
    year: "1970",
  },
  {
    title: "In Radebeul/Dresden geboren",
    text: "",
    year: "1954",
  },
];

export const awards = [
  {
    name: "Nominierung",
    text: "Für den Deutschen Engagementpreis 2015",
    year: "2015",
  },
  {
    name: "Preis",
    text: "25 Jahre Mauerfall: Geschichte erinnern – Gegenwart gestalten",
    year: "2014",
  },
  {
    name: "Konrad-Wolf-Preis 2013",
    text: "An Ostkreuz Agentur der Fotografen",
    year: "2013",
  },
  {
    name: "Einheitspreis – Bürgerpreis der Deutschen Einheit",
    text: "Für sein Lebenswerk",
    year: "2006",
  },
  {
    name: "Erhalt des Bundesverdienstkreuzes",
    text: "",
    year: "1997",
  },
];

export const collections = [
  {
    name: "Deutsches Historisches Museum Berlin",
    text: "Berlin",
  },
  {
    name: "Stadtmuseum Berlin",
    text: "Berlin",
  },
  {
    name: "Zeitgeschichtliches Forum Leipzig",
    text: "Stiftung Haus der Geschichte der Bundesrepublik Deutschland, Leipzig",
  },
  {
    name: "Forschungs- und Gedenkstätte Normannenstraße, ASTAK e.V.",
    text: "Berlin",
  },
  {
    name: "McKinsey & Company",
    text: "Berlin",
  },
  {
    name: "dug Telecom AG",
    text: "Berlin",
  },
  {
    name: "bauderfilm",
    text: "Berlin",
  },
  {
    name: "Weitere Sammlungen",
    text: "u.a.: Giovanni di Lorenzo, Hamburg/Berlin; Martin Schöller, New York",
  },
];

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="m-0 font-mono text-[10px] leading-[1.5] tracking-[0.075em] text-[color:var(--muted)] uppercase">
      {children}
    </p>
  );
}

export default function AboutPage() {
  return (
    <main className="mx-auto w-[min(100%,1720px)] px-[clamp(22px,5.2vw,88px)] pt-[clamp(42px,6vw,78px)] pb-[clamp(82px,10vw,132px)] max-[650px]:px-5 max-[650px]:pt-10">
      <section
        className="mt-[clamp(20px,3vw,40px)] grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start gap-[clamp(40px,5vw,76px)] max-[760px]:grid-cols-1 max-[760px]:gap-8"
        aria-label="Einführung"
      >
        <figure className="m-0 w-full max-w-[420px] max-[760px]:max-w-[min(100%,420px)]">
          <div className="relative aspect-[0.78] w-full bg-[var(--surface)]">
            <Image
              src="/hauswald.jpg"
              alt="Porträt von Harald Hauswald"
              fill
              sizes="(max-width: 760px) 90vw, 420px"
              className="object-cover grayscale"
            />
          </div>
        </figure>

        <div className="max-w-[680px] pt-1">
          <SectionEyebrow>Fotograf · Berlin</SectionEyebrow>

          <h1 className="mt-5 mb-0 ml-[-0.055em] text-[clamp(40px,4vw,54px)] leading-[0.98] font-[430] tracking-[-0.085em] max-[650px]:text-[42px]">
            Harald Hauswald
          </h1>

          <div className="mt-8 max-w-[620px] text-[15px] leading-[1.8] text-[#aaa9a6] max-[650px]:mt-6 max-[650px]:text-[14px]">
            <p className="m-0 mb-6">
              Harald Hauswald wurde 1954 in der sächsischen Provinz in Radebeul,
              bei Dresden geboren.
            </p>

            <p className="m-0 mb-6">
              Nach einer Lehre als Fotograf und verschiedenen Jobs zog er 1978
              nach Ostberlin. Das soziale Interesse machte ihn zusammen mit
              seiner künstlerischen Ambition innerhalb kürzester Zeit zu einem
              bedeutenden Fotografen des Ostens. Als einer der wenigen
              DDR-Fotografen veröffentlichte er anfangs anonym und ab Mitte der
              80er Jahre unter seinem richtigen Namen Fotoreportagen in
              westlichen Magazinen wie GEO, dem Zeitmagazin oder der Taz. 1989
              wurde Harald Hauswald in den Verband Bildender Künstler der DDR
              (VBK) aufgenommen. Ab 1990 gründete er mit sechs weiteren
              DDR-Fotografen die Agentur OSTKREUZ.
            </p>

            <p className="m-0">
              Mittlerweile ist Harald Hauswald Träger des Bundesverdienstkreuzes
              und des Bürgerpreises der deutschen Einheit. Mit mehr als 350
              Einzelausstellungen und zahlreichen Publikationen zum Thema
              Ost-Berlin ist er zu einem angesehenen deutschen Fotografen
              geworden. Seine Bilder aus der Zeit vor der Wende haben das Bild
              der DDR und die Erinnerungen an Ostberlin deutlich mitgeprägt.
              Seine große Einzelausstellung bei C/O Berlin 2020–2022 hatte knapp
              75.000 Besucher.
            </p>
          </div>
        </div>
      </section>

      <div className="mt-[clamp(76px,10vw,140px)] grid grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] items-start gap-[clamp(42px,8vw,120px)] max-[850px]:grid-cols-1 max-[850px]:gap-[58px]">
        <section aria-labelledby="biografie-title">
          <h2
            className="m-0 border-b border-[color:var(--border)] pb-[17px] text-[22px] font-[430] leading-[1.1] tracking-[-0.045em]"
            id="biografie-title"
          >
            Biografie
          </h2>
          <ol className="m-0 list-none border-b border-[color:var(--border)] p-0">
            {biography.map((entry, index) => (
              <li
                className="grid grid-cols-[minmax(0,1fr)_max-content] items-start gap-5 border-b border-[color:var(--border)] py-[15px] last:border-b-0 max-[650px]:gap-4 max-[650px]:py-[14px]"
                key={`${entry.year}-${index}`}
              >
                <div className="min-w-0">
                  <h3 className="m-0 text-[14px] font-[430] leading-[1.4] tracking-[-0.02em] text-[color:var(--foreground)]">
                    {entry.title}
                  </h3>

                  {entry.text && (
                    <p className="mt-2 mb-0 text-[13px] leading-[1.55] text-[#aaa9a6]">
                      {entry.text}
                    </p>
                  )}
                </div>

                <span className="justify-self-end whitespace-nowrap pt-1 font-mono text-[10px] tracking-[0.035em] text-[color:var(--muted)]">
                  {entry.year}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <div className="space-y-[clamp(48px,6vw,78px)]">
          <section aria-labelledby="auszeichnungen-title">
            <h2
              className="m-0 border-b border-[color:var(--border)] pb-[17px] text-[22px] font-[430] leading-[1.1] tracking-[-0.045em]"
              id="auszeichnungen-title"
            >
              Auszeichnungen
            </h2>
            <ul className="m-0 list-none border-b border-[color:var(--border)] p-0">
              {awards.map((award, index) => (
                <li
                  className="grid grid-cols-[minmax(0,1fr)_max-content] items-start gap-4 border-b border-[color:var(--border)] py-[15px] last:border-b-0"
                  key={`${award.name}-${index}`}
                >
                  <div className="min-w-0">
                    <h3 className="m-0 text-[13px] font-[430] leading-[1.55] text-[color:var(--foreground)]">
                      {award.name}
                    </h3>
                    {award.text && (
                      <p className="mt-1 mb-0 text-[13px] leading-[1.55] text-[#aaa9a6]">
                        {award.text}
                      </p>
                    )}
                  </div>
                  <span className="justify-self-end whitespace-nowrap pt-1 font-mono text-[10px] tracking-[0.035em] text-[color:var(--muted)]">
                    {award.year}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="sammlungen-title">
            <h2
              className="m-0 border-b border-[color:var(--border)] pb-[17px] text-[22px] font-[430] leading-[1.1] tracking-[-0.045em]"
              id="sammlungen-title"
            >
              Sammlungen
            </h2>
            <ul className="m-0 list-none border-b border-[color:var(--border)] p-0">
              {collections.map((collection, index) => (
                <li
                  className="border-b border-[color:var(--border)] py-[13px] last:border-b-0"
                  key={`${collection.name}-${index}`}
                >
                  <h3 className="m-0 text-[13px] font-[430] leading-[1.55] text-[color:var(--foreground)]">
                    {collection.name}
                  </h3>
                  {collection.text && (
                    <p className="mt-1 mb-0 text-[13px] leading-[1.55] text-[#aaa9a6]">
                      {collection.text}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
