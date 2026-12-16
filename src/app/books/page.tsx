import Image from "next/image";

export default function BooksPage() {
  return (
    <main className="mx-auto grid w-[min(100%,1720px)] grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] items-center gap-[clamp(48px,8vw,128px)] px-[clamp(22px,5.2vw,88px)] pt-[clamp(48px,7vw,96px)] pb-[clamp(78px,10vw,136px)] max-[850px]:grid-cols-1 max-[850px]:gap-[clamp(48px,9vw,80px)] max-[650px]:px-5 max-[650px]:pt-10">
      <section className="max-w-[650px]" aria-labelledby="book-title">
        <p className="m-0 font-mono text-[10px] uppercase tracking-[0.075em] text-[color:var(--muted)]">
          Publikation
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
        <div className="relative aspect-square w-full max-w-[520px] [filter:drop-shadow(0_24px_24px_rgb(0_0_0_/_0.32))] max-[850px]:max-w-[min(78vw,460px)] max-[500px]:max-w-[min(88vw,400px)]">
          <div className="absolute inset-[1.5%] translate-x-[1.2%] translate-y-[1.4%] bg-[color:var(--foreground)] shadow-[0_8px_16px_rgb(0_0_0_/_0.24)]" aria-hidden="true" />
          <div className="absolute top-0 left-0 right-[2.7%] bottom-[2.7%] overflow-hidden bg-[var(--surface)] shadow-[inset_0_0_0_1px_rgb(255_255_255_/_0.14)] [transform:perspective(1400px)_rotateX(2deg)_rotateZ(-0.6deg)]">
            <Image
              src="/kadeo.jpeg"
              alt="Cover des Fotobuchs KaDeO – Kaufhaus des Ostens, Gesichter eingefangen"
              fill
              sizes="(max-width: 500px) 88vw, (max-width: 850px) 78vw, 520px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>
    </main>
  );
}
