import Image from "next/image";

export default function BooksPage() {
  return (
    <main className="mx-auto grid w-[min(100%,1720px)] grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] items-center gap-[clamp(48px,8vw,128px)] px-[clamp(22px,5.2vw,88px)] pt-[clamp(48px,7vw,96px)] pb-[clamp(78px,10vw,136px)] max-[850px]:grid-cols-1 max-[850px]:gap-[clamp(48px,9vw,80px)] max-[650px]:px-5 max-[650px]:pt-10">
      <section className="max-w-[650px]" aria-labelledby="book-title">
        <p className="m-0 font-mono text-[10px] uppercase tracking-[0.075em] text-[color:var(--muted)]">
          Neuerscheinung · November 2026
        </p>
        <h1
          className="mt-5 mb-0 text-[clamp(52px,6vw,82px)] font-[430] leading-[0.95] tracking-[-0.085em] max-[650px]:text-[56px]"
          id="book-title"
        >
          KaDeO
        </h1>
        <p className="mt-4 mb-0 text-[clamp(18px,2vw,23px)] leading-[1.35] tracking-[-0.04em] text-[color:var(--foreground)]">
          Kaufhaus des Ostens – Gesichter eingefangen
        </p>

        <div className="mt-8 max-w-[590px] space-y-5 text-[14px] leading-[1.8] text-[#aaa9a6] max-[650px]:mt-6 max-[650px]:text-[13px]">
          <p className="m-0">
            Der Fotograf Harald Hauswald hat Anfang der 1980er-Jahre kurz vor
            dem endgültigen Verschwinden des historischen Passage-Kaufhauses
            zwischen Oranienburger und Friedrichstraße die besondere Ästhetik
            des verfallenden Gebäudes in eindrucksvollen Aufnahmen dokumentiert.
            Seine Fotografien lassen den einstigen Glanz der großen Architektur
            ein letztes Mal erahnen.
          </p>
          <p className="m-0">
            Der Charme des Verfalls, des Ruinösen, Unperfekten und Improvisierten
            war an vielen Stellen typisch für die DDR und prägte so auch das
            Leben der Menschen. Daher hat Hauswald den Aufnahmen des Gebäudes
            zeitgenössische Porträts gegenübergestellt: Gesichter aus Ost-Berlin,
            Menschen, die sich kreativ und unverdrossen arrangierten in einer
            dem Verfall preisgegebenen Umwelt. Dies sollte für Harald Hauswald
            ein Hauptthema seiner fotografischen Kunst werden und seine Bilder
            später berühmt machen. Hier begegnen wir ihm in frühen Aufnahmen,
            nur wenige Jahre nach seiner Ankunft in Berlin.
          </p>
        </div>

        <div className="mt-8 flex max-w-[590px] items-baseline justify-between gap-5 border-t border-[color:var(--border)] pt-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[color:var(--muted)]">
            Format
          </span>
          <span className="text-[13px] text-[color:var(--foreground)]">
            280 × 280 mm
          </span>
        </div>
      </section>

      <section
        className="flex min-w-0 items-center justify-center py-8 max-[850px]:py-0"
        aria-label="Buchcover KaDeO"
      >
        <div className="relative aspect-[2/1] w-full max-w-[760px] max-[850px]:aspect-square max-[850px]:max-w-[min(88vw,460px)]">
          <div className="absolute top-1/2 right-[1%] aspect-square w-[49%] -translate-y-1/2 max-[850px]:right-0 max-[850px]:w-full">
            <div
              className="absolute inset-[1%] translate-x-[1.3%] translate-y-[1.3%] bg-[color:var(--foreground)] shadow-[2px_5px_10px_rgb(0_0_0_/_0.28)]"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 overflow-hidden bg-[var(--surface)] shadow-[0_12px_20px_rgb(0_0_0_/_0.22)]"
              aria-hidden="true"
            >
              <Image
                src="/kadeo.jpeg"
                alt="Cover des Fotobuchs KaDeO – Kaufhaus des Ostens, Gesichter eingefangen"
                fill
                sizes="(max-width: 850px) 88vw, 380px"
                className="object-cover"
                priority
              />
              <span className="absolute inset-y-0 left-0 w-[1.5%] bg-black/15" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
