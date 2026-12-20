"use client";
import { useTranslations } from "../../i18n/provider";

import { NewsList } from "../components/news-list";
import { news } from "./news-data";

export default function NewsPage() {
  const t = useTranslations();
  return (
    <main className="mx-auto w-[min(100%,1720px)] px-[clamp(22px,5.2vw,88px)] pt-[clamp(42px,6vw,78px)] pb-[clamp(70px,9vw,120px)] max-[650px]:px-5 max-[650px]:pt-10">
      <div className="border-b border-[color:var(--border)] pb-[30px] max-[650px]:pb-[23px]">
        <h1 className="mt-[13px] mb-0 ml-[-0.04em] text-[clamp(42px,5.5vw,76px)] leading-[0.95] font-[430] tracking-[-0.075em] max-[650px]:text-[52px]">{t["nav.news"]}</h1>
      </div>
      <NewsList entries={news} />
    </main>
  );
}
