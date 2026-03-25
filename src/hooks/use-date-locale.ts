import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { pt, fr, es, enUS, type Locale } from "date-fns/locale";

const localeMap: Record<string, Locale> = {
  pt,
  en: enUS,
};

export function useDateLocale() {
  const { i18n } = useTranslation();
  return useMemo(() => localeMap[i18n.language] || enUS, [i18n.language]);
}
