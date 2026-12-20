"use client";

import { useLocale, useTranslations } from "../../i18n/provider";
import { legalContact, legalCopy } from "../legal/legal-copy";

export function LegalPage({ kind }: { kind: "imprint" | "privacy" }) {
  const locale = useLocale();
  const t = useTranslations();
  const copy = legalCopy[locale];

  return (
    <main className="mx-auto w-[min(100%,1720px)] px-[clamp(22px,5.2vw,88px)] pt-[clamp(42px,6vw,78px)] pb-[clamp(82px,10vw,132px)] max-[650px]:px-5 max-[650px]:pt-10">
      <div className="max-w-[760px]">
        <h1 className="m-0 text-[clamp(38px,5vw,64px)] font-[400] leading-[1.05] tracking-[-0.055em] text-[color:var(--foreground)]">
          {kind === "imprint" ? t["common.imprint"] : t["legal.privacyTitle"]}
        </h1>
        <p className="mt-6 mb-0 border-l border-[color:var(--border)] pl-4 text-[13px] leading-[1.65] text-[color:var(--muted)]">
          {copy[kind].notice}
        </p>

        {kind === "imprint" ? (
          <div className="mt-10 space-y-9">
            <section>
              <h2 className="mb-4 border-b border-[color:var(--border)] pb-4 text-[22px] font-[430] tracking-[-0.045em]">{copy.imprint.operator}</h2>
              <address className="text-[15px] not-italic leading-[1.8] text-[#aaa9a6]">
                {legalContact.name}<br />{copy.imprint.profession}<br />{copy.imprint.address}
              </address>
            </section>
            <section>
              <h2 className="mb-4 border-b border-[color:var(--border)] pb-4 text-[22px] font-[430] tracking-[-0.045em]">{copy.imprint.contact}</h2>
              <address className="flex flex-col items-start gap-2 text-[15px] not-italic leading-[1.8] text-[#aaa9a6]">
                <a className="underline decoration-[color:var(--border)] underline-offset-4 hover:decoration-current" href={`mailto:${legalContact.email}`}>{legalContact.email}</a>
                <a className="underline decoration-[color:var(--border)] underline-offset-4 hover:decoration-current" href={legalContact.phoneHref}>{legalContact.phone}</a>
              </address>
            </section>
          </div>
        ) : (
          <div className="mt-10 space-y-9">
            {copy.privacy.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="mb-4 border-b border-[color:var(--border)] pb-4 text-[22px] font-[430] tracking-[-0.045em]">{section.heading}</h2>
                <div className="space-y-4 text-[15px] leading-[1.8] text-[#aaa9a6] max-[650px]:text-[14px]">
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.link && (
                    <a className="inline-block underline decoration-[color:var(--border)] underline-offset-4 hover:decoration-current" href={section.link.href} target="_blank" rel="noopener noreferrer">
                      {section.link.label} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
