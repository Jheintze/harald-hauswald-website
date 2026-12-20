"use client";
import { useTranslations } from "../../i18n/provider";

import { PagePlaceholder } from "../components/page-placeholder";

export default function DatenschutzPage() {
  const t = useTranslations();
  return (
    <PagePlaceholder
      title={t["common.privacy"]}
      description={t["legal.privacyText"]}
    />
  );
}
