import Link from "next/link";

export function Footer() {
  return (
    <footer className="pt-[clamp(72px,10vw,132px)]" id="contact">
      <div className="grid grid-cols-[1fr_1fr_auto] items-end gap-6 pb-[55px] max-[650px]:grid-cols-[minmax(0,1fr)_auto] max-[650px]:items-center max-[650px]:gap-x-3 max-[650px]:gap-y-[17px] max-[650px]:pb-[38px]">
        <Link
          className="w-fit text-[clamp(30px,4.4vw,58px)] leading-none font-[430] tracking-[-0.075em] max-[650px]:col-span-2 max-[650px]:whitespace-nowrap max-[650px]:text-[clamp(30px,9vw,38px)]"
          href="/"
        >
          Harald Hauswald
        </Link>
        <p className="m-0 mb-1 text-[12px] text-[color:var(--muted)] max-[650px]:col-[1] max-[650px]:text-[11px]">
          Fotograf · Berlin
        </p>
        <Link
          className="flex items-center gap-[25px] border-b border-[#585856] pb-[9px] text-[12px] max-[650px]:col-[2] max-[650px]:row-[2] max-[650px]:gap-[10px] max-[650px]:whitespace-nowrap max-[650px]:text-[11px]"
          href="/contact"
        >
          Kontakt aufnehmen <span className="text-[color:var(--muted)]" aria-hidden="true">↗</span>
        </Link>
      </div>
      <div className="grid min-h-16 grid-cols-[1fr_auto_1fr] items-center gap-5 border-t border-[color:var(--border)] font-mono text-[9px] text-[color:var(--muted)] max-[650px]:grid-cols-[minmax(0,1fr)_auto] max-[650px]:gap-3 max-[650px]:py-[19px] max-[650px]:leading-[1.6]">
        <span className="max-[650px]:whitespace-nowrap">© Harald Hauswald {new Date().getFullYear()}</span>
        <div className="flex items-center gap-[23px] max-[650px]:col-span-2 max-[650px]:row-[2] max-[650px]:w-full max-[650px]:justify-between max-[650px]:gap-2">
          <Link className="max-[650px]:whitespace-nowrap" href="/contact">Kontakt</Link>
          <Link className="max-[650px]:whitespace-nowrap" href="/impressum">Impressum</Link>
          <Link className="max-[650px]:whitespace-nowrap" href="/datenschutz">Datenschutz</Link>
        </div>
        <span className="justify-self-end max-[650px]:col-[2] max-[650px]:row-[1] max-[650px]:whitespace-nowrap">
          Berlin · Deutschland
        </span>
      </div>
    </footer>
  );
}
