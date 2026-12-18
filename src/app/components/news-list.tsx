import type { NewsEntry } from "../news/news-data";

export function NewsList({ entries }: { entries: NewsEntry[] }) {
  return (
    <div className="border-b border-[color:var(--border)]" id="news-list">
      {entries.map((item, index) => (
        <article
          className="grid min-h-[166px] grid-cols-[44px_minmax(112px,0.55fr)_minmax(0,1.8fr)_28px] items-center gap-[clamp(18px,3vw,46px)] border-b border-[color:var(--border)] py-[25px] last:border-b-0 max-[650px]:min-h-0 max-[650px]:grid-cols-[29px_1fr_20px] max-[650px]:gap-x-[15px] max-[650px]:gap-y-[10px] max-[650px]:py-[22px] max-[650px]:pb-6"
          key={item.title}
        >
          <span className="font-mono text-[9px] leading-[1.5] tracking-[0.035em] text-[color:var(--muted)] max-[650px]:col-[1] max-[650px]:row-[1]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <time
            className="self-center font-mono text-[10px] leading-[1.5] tracking-[0.035em] text-[color:var(--muted)] max-[650px]:col-[2] max-[650px]:row-[1] max-[650px]:justify-self-start"
            dateTime={item.date.split(".").reverse().join("-")}
          >
            {item.date}
          </time>
          <div className="max-[650px]:col-[2] max-[650px]:row-[2]">
            <p className="mt-0 mb-2 font-mono text-[9px] leading-[1.5] tracking-[0.07em] text-[color:var(--muted)] uppercase">
              {item.category}
            </p>
            <h3 className="m-0 text-[clamp(19px,2.2vw,28px)] leading-[1.2] font-[430] tracking-[-0.045em] max-[650px]:text-[21px]">
              {item.title}
            </h3>
            <p className="mt-[9px] mb-0 max-w-[530px] text-[12px] leading-[1.65] text-[#9d9d99] max-[650px]:text-[11px]">
              {item.description}
            </p>
            {item.externalLink && (
              <a
                className="mt-3 inline-block border-b border-[color:var(--border)] pb-1 text-[11px] text-[color:var(--muted)] hover:text-[color:var(--foreground)]"
                href={item.externalLink.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.externalLink.label} (öffnet in neuem Tab)`}
              >
                {item.externalLink.label}
              </a>
            )}
          </div>
          <span
            className="justify-self-end font-mono text-[14px] leading-[1.5] tracking-[0.035em] text-[#b6b6b2] max-[650px]:col-[3] max-[650px]:row-[1]"
            aria-hidden="true"
          >
            ↗
          </span>
        </article>
      ))}
    </div>
  );
}
