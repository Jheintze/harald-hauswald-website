import Image from "next/image";
import { ArrowLink } from "../components/arrow-link";

export default function ArchivPage() {
  return (
    <main className="mx-auto w-[min(100%,1720px)] px-[clamp(22px,5.2vw,88px)] pt-[clamp(42px,6vw,78px)] pb-[clamp(82px,10vw,132px)] max-[650px]:px-5 max-[650px]:pt-10">
      <div className="mt-[clamp(20px,3vw,40px)] grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start gap-[clamp(40px,5vw,76px)] max-[760px]:grid-cols-1 max-[760px]:gap-8">
        <figure className="m-0 w-full max-w-[480px]">
          <div className="relative aspect-[1200/811] w-full bg-[var(--surface)]">
            <Image
              src="/hauswaldarchiv.jpg"
              alt="Porträt von Harald Hauswald, Foto von Ute Mahler/Ostkreuz"
              fill
              sizes="(max-width: 760px) 90vw, 480px"
              className="object-cover grayscale"
            />
          </div>
        </figure>

        <div className="max-w-[680px] pt-1">
          <h1 className="m-0 ml-[-0.055em] text-[clamp(40px,4vw,54px)] leading-[0.98] font-[430] tracking-[-0.085em] max-[650px]:text-[42px]">
            Archiv
          </h1>

          <section className="mt-8" aria-labelledby="lebenswerk-title">
            <h2 className="m-0 text-[22px] font-[430] leading-[1.1] tracking-[-0.045em]" id="lebenswerk-title">Lebenswerk</h2>
            <p className="mt-4 mb-0 max-w-[620px] text-[15px] leading-[1.8] text-[#aaa9a6] max-[650px]:text-[14px]">
              Harald Hauswald möchte sein fotografisches Lebenswerk langfristig sichern und sein gesamtes Archiv in geeignete Hände übergeben.
            </p>
          </section>

          <section className="mt-10 border-t border-[color:var(--border)] pt-6" aria-labelledby="archivbeschreibung-title">
            <h2 className="m-0 text-[22px] font-[430] leading-[1.1] tracking-[-0.045em]" id="archivbeschreibung-title">Archivbeschreibung</h2>
            <div className="mt-5 max-w-[620px] space-y-6 text-[15px] leading-[1.8] text-[#aaa9a6] max-[650px]:text-[14px]">
              <p>Das Archiv von Harald Hauswald ist eine der größten, umfangreichsten und vielfältigsten fotografischen Sammlungen aus privater Hand über einen Zeitraum von fünf Jahrzehnten, vorwiegend aus dem Osten Deutschlands.</p>
              <p>Insgesamt befinden sich im Archiv zurzeit über 8.000 hochauflösende Scans einzelner Fotografien.</p>
              <p>Der erste Teil umfasst ca. 250.000 Negative aus den Siebzigern, Achtzigern, dem Ende der DDR und den Umbruchszeiten Anfang der neunziger Jahre.</p>
              <p>Inhaltliche Schwerpunkte aus dieser Zeit liegen unter anderem in den Bereichen Jugendkulturen, aus Klubs, von Punks bis Hooligans, Opposition, Behindertenarbeit, Kultur, privates Umfeld und Straßen- und Landschaftsfotografie.</p>
              <p>Keine andere private Sammlung kann im Bereich Friedensbewegung und Jugend solch eine große Vielfalt aufweisen.</p>
              <p>Dieses Schwarz-Weiß-Archiv wird ab 1985 von mehreren tausend Farbdias, hauptsächlich Kodak-Material, ergänzt.</p>
              <p>Im Zuge der Sichtung und Aufbereitung des ersten Teils des Archivs wurde eine umfassende Werksübersicht erstellt. Von 7.500 Filmen sind digitale Kontaktbögen sowie eine Auswahl von über 6.000 Feinscans einzelner Fotografien angefertigt worden.</p>
              <p>Das Projekt hat die Bundesstiftung zur Aufarbeitung der SED-Diktatur über drei Jahre hinweg betreut und finanziert.</p>
              <p>Der zweite Teil des Archivs beinhaltet einige tausend Schwarz-Weiß-Negative und Farbdias nach dem Zusammenbruch der DDR bis heute.</p>
              <p>Hinzu kommen Reisereportagen aus Europa, mit Schwerpunkt Osteuropa („Wir sind umgezogen! Nach gegenüber“), weiterhin aus den USA, Afrika, Sibirien und Shanghai.</p>
              <p>In den letzten Jahren überwiegt der Anteil an digitaler Fotografie.</p>
              <p>Zahlreiche Bildbände und unzählige Buchbeteiligungen und Ausstellungen sind aus diesem Bestand zusammengestellt worden.</p>
            </div>
          </section>

          <section className="mt-10 border-t border-[color:var(--border)] pt-6" aria-labelledby="archiv-kontakt-title">
            <h2 className="m-0 text-[22px] font-[430] leading-[1.1] tracking-[-0.045em]" id="archiv-kontakt-title">Kontakt</h2>
            <p className="mt-5 mb-6 max-w-[620px] text-[15px] leading-[1.8] text-[#aaa9a6] max-[650px]:text-[14px]">
              Sollten Sie an einem potenziellen Erwerb des Archivs interessiert sein, freut sich Harald Hauswald über Ihre Kontaktaufnahme zu einem unverbindlichen Gespräch.
            </p>
            <ArrowLink href="/contact">Kontakt aufnehmen</ArrowLink>
          </section>
        </div>
      </div>
    </main>
  );
}
