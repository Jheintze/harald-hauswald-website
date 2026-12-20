"use client";
import { useTranslations } from "../../i18n/provider";
import { useState } from "react";

export default function ContactPage() {
  const t = useTranslations();
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    const formData = new FormData(event.currentTarget);
    formData.append(
      "access_key",
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY!,
    );
    formData.append("subject", t["contact.subject"]);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (response.ok && result.success === true) {
        setStatus("success");
        form.reset();
      } else {
        console.error("Web3Forms error:", result);
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }
  return (
    <main className="mx-auto w-full max-w-[1440px] px-[clamp(24px,6vw,96px)] pb-[120px] pt-[clamp(100px,13vw,170px)]">
      <div className="max-w-[720px]">
        <p className="mb-5 text-[10px] uppercase tracking-[0.16em] text-[color:var(--muted)]">{t["nav.contact"]}</p>

        <h1 className="m-0 text-[clamp(38px,5vw,64px)] font-[400] leading-[1.05] tracking-[-0.055em] text-[color:var(--foreground)]">{t["contact.heading"]}</h1>

        <p className="mt-7 max-w-[560px] text-[15px] leading-[1.8] text-[#aaa9a6]">{t["contact.intro"]}</p>
      </div>

      <div className="mt-[clamp(70px,9vw,120px)] grid grid-cols-[minmax(0,1.35fr)_minmax(240px,0.65fr)] gap-[clamp(50px,9vw,140px)] max-[800px]:grid-cols-1 max-[800px]:gap-[70px]">
        <section aria-labelledby="nachricht-title">
          <h2
            id="nachricht-title"
            className="mb-8 border-b border-[color:var(--border)] pb-[17px] text-[20px] font-[430] tracking-[-0.035em] text-[color:var(--foreground)]"
          >{t["contact.message"]}</h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-7"
            onInvalid={(event) => {
              const field = event.target as HTMLInputElement | HTMLTextAreaElement;
              field.setCustomValidity(field.validity.typeMismatch ? t["contact.invalidEmail"] : t["contact.required"]);
            }}
            onInput={(event) => {
              const field = event.target as HTMLInputElement | HTMLTextAreaElement;
              field.setCustomValidity("");
            }}>
            <div>
              <label
                htmlFor="name"
                className="mb-3 block text-[11px] tracking-[0.04em] text-[color:var(--muted)]"
              >{t["contact.name"]}</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full border-0 border-b border-[color:var(--border)] bg-transparent px-0 py-3 text-[14px] text-[color:var(--foreground)] outline-none transition-colors placeholder:text-[#666] focus:border-[color:var(--foreground)]"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-3 block text-[11px] tracking-[0.04em] text-[color:var(--muted)]"
              >{t["contact.email"]}</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full border-0 border-b border-[color:var(--border)] bg-transparent px-0 py-3 text-[14px] text-[color:var(--foreground)] outline-none transition-colors placeholder:text-[#666] focus:border-[color:var(--foreground)]"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-3 block text-[11px] tracking-[0.04em] text-[color:var(--muted)]"
              >{t["contact.yourMessage"]}</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="w-full resize-y border-0 border-b border-[color:var(--border)] bg-transparent px-0 py-3 text-[14px] leading-[1.7] text-[color:var(--foreground)] outline-none transition-colors placeholder:text-[#666] focus:border-[color:var(--foreground)]"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="border border-[color:var(--border)] px-7 py-3 text-[11px] tracking-[0.06em] text-[color:var(--foreground)] transition-colors hover:border-[color:var(--foreground)]"
              >
                {status === "sending" ? t["contact.sending"] : t["contact.send"]}
                <span className="ml-5">↗</span>
              </button>
            </div>
          </form>
          {status === "success" && (
            <p className="mt-5 text-[13px] text-[color:var(--foreground)]">{t["contact.success"]}</p>
          )}

          {status === "error" && (
            <p className="mt-5 text-[13px] text-red-400">{t["contact.error"]}</p>
          )}
        </section>

        <aside className="max-[800px]:border-t max-[800px]:border-[color:var(--border)] max-[800px]:pt-10">
          <h2 className="mb-8 border-b border-[color:var(--border)] pb-[17px] text-[20px] font-[430] tracking-[-0.035em] text-[color:var(--foreground)]">{t["contact.direct"]}</h2>

          <div className="space-y-8">
            <div>
              <p className="mb-2 text-[11px] tracking-[0.04em] text-[color:var(--muted)]">
                Harald Hauswald
              </p>
              <p className="m-0 text-[14px] leading-[1.7] text-[color:var(--foreground)]">
                Berlin
              </p>
            </div>

            <div>
              <p className="mb-2 text-[11px] tracking-[0.04em] text-[color:var(--muted)]">{t["contact.emailLabel"]}</p>
              <a
                href="mailto:haraldhauswald@yahoo.de"
                className="text-[14px] text-[color:var(--foreground)] underline decoration-[color:var(--border)] underline-offset-4 transition-colors hover:decoration-[color:var(--foreground)]"
              >
                haraldhauswald@yahoo.de
              </a>
            </div>

            <div>
              <p className="mb-2 text-[11px] tracking-[0.04em] text-[color:var(--muted)]">{t["contact.phone"]}</p>
              <a
                href="tel:+491715311419"
                className="text-[14px] text-[color:var(--foreground)] underline decoration-[color:var(--border)] underline-offset-4 transition-colors hover:decoration-[color:var(--foreground)]"
              >
                +49 (0) 171 5311419
              </a>
            </div>
          </div>
          <div className="mt-12 border-t border-[color:var(--border)] pt-7">
            <p className="mb-5 text-[11px] tracking-[0.04em] text-[color:var(--muted)]">
                {t["contact.social"]}
            </p>

            <div className="flex flex-col items-start gap-4">
              <a
                href="https://www.instagram.com/haraldhauswald"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] text-[color:var(--foreground)] underline decoration-[color:var(--border)] underline-offset-4 transition-colors hover:decoration-[color:var(--foreground)]"
              >
                Instagram ↗
              </a>

              <a
                href="https://de-de.facebook.com/harald.hauswald"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] text-[color:var(--foreground)] underline decoration-[color:var(--border)] underline-offset-4 transition-colors hover:decoration-[color:var(--foreground)]"
              >
                Facebook ↗
              </a>

              <a
                href="https://www.linkedin.com/in/harald-hauswald-a32a33100"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] text-[color:var(--foreground)] underline decoration-[color:var(--border)] underline-offset-4 transition-colors hover:decoration-[color:var(--foreground)]"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
