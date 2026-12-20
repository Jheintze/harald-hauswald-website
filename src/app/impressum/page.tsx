"use client";
import { useTranslations } from "../../i18n/provider";

import { PagePlaceholder } from "../components/page-placeholder";

export default function ImpressumPage() {
  const t = useTranslations();
  return (
    <PagePlaceholder
      title={t["common.imprint"]}
      description={t["legal.imprintText"]}
    />
  );
}
