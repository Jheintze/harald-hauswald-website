import { LocalizedLink as Link } from "../../i18n/provider";
import type { ReactNode } from "react";

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
};

export function ArrowLink({
  href,
  children,
  className = "",
  target,
  rel,
}: ArrowLinkProps) {
  return (
    <Link
      className={`inline-flex w-fit items-center justify-between gap-[26px] border-b border-[#585856] pb-[9px] text-[12px] leading-[1.3] text-[color:var(--foreground)] ${className}`}
      href={href}
      target={target}
      rel={rel}
    >
      <span>{children}</span>
      <span className="text-[14px] text-[color:var(--muted)]" aria-hidden="true">
        ↗
      </span>
    </Link>
  );
}