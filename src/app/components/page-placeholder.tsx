import { SiteHeader } from "./site-header";

type PagePlaceholderProps = {
  title: string;
  description: string;
};

export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <main className="mx-auto w-[min(100%,1720px)] px-[clamp(22px,5.2vw,88px)] max-[650px]:px-5">
      <SiteHeader />
      <section className="flex min-h-[min(700px,calc(100svh-104px))] flex-col items-start justify-center border-b border-[color:var(--border)] py-[90px] max-[650px]:min-h-[calc(100svh-132px)] max-[650px]:py-16" aria-labelledby="placeholder-title">
        <p className="m-0 font-mono text-[10px] leading-[1.5] tracking-[0.075em] text-[color:var(--muted)] uppercase">Harald Hauswald · Berlin</p>
        <h1 className="mt-6 mb-0 ml-[-0.06em] text-[clamp(58px,10vw,128px)] leading-[0.95] font-[430] tracking-[-0.085em] max-[650px]:text-[clamp(56px,15vw,88px)]" id="placeholder-title">
          {title}
        </h1>
        <p className="mt-6 mb-[29px] max-w-[430px] text-[14px] leading-[1.75] text-[#aaa9a6]">{description}</p>
      </section>
    </main>
  );
}
