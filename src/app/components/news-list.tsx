"use client";

import { useLocale } from "../../i18n/provider";
import { localizeNews } from "../../i18n/content";
import type { NewsEntry } from "../news/news-data";
import { ArrowLink } from "./arrow-link";

export function NewsList({ entries }: { entries: NewsEntry[] }) {
  const locale = useLocale();
  return (
    <div className="border-b border-[color:var(--border)]" id="news-list">
      {entries.map((item) => localizeNews(item, locale)).map((item, index) => (
        <article
          className="grid grid-cols-[44px_minmax(112px,0.55fr)_minmax(0,2.2fr)] items-center gap-[clamp(18px,3vw,46px)] border-b border-[color:var(--border)] py-[25px] last:border-b-0 max-[650px]:grid-cols-[29px_minmax(0,1fr)] max-[650px]:gap-x-[15px] max-[650px]:gap-y-[10px] max-[650px]:py-[22px] max-[650px]:pb-6"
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
          <div className="flex min-w-0 flex-col max-[650px]:col-[2] max-[650px]:row-[2]">
            <p className="mt-0 mb-2 font-mono text-[9px] leading-[1.5] tracking-[0.07em] text-[color:var(--muted)] uppercase">
              {item.category}
            </p>
            <h3 className="m-0 text-[clamp(19px,2.2vw,28px)] leading-[1.2] font-[430] tracking-[-0.045em] max-[650px]:text-[21px]">
              {item.title}
            </h3>
            <p className="mt-3 mb-0 w-full max-w-[720px] text-[12px] leading-[1.65] text-[#9d9d99] max-[650px]:text-[11px]">
              {item.description}
            </p>
            {item.externalLink && (
              <ArrowLink
                href={item.externalLink.href}
                className="mt-5 self-end max-[650px]:self-start max-[650px]:text-[11px]"
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.externalLink.label}
              </ArrowLink>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
