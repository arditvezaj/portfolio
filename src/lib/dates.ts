import type { Locale } from "@/i18n/locales";

const months: Record<Locale, { long: string; short: string }> = {
  en: {
    long: "January February March April May June July August September October November December",
    short: "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec",
  },
  sq: {
    long: "janar shkurt mars prill maj qershor korrik gusht shtator tetor nëntor dhjetor",
    short: "jan shk mar pri maj qer korr gush sht tet nën dhj",
  },
  de: {
    long: "Januar Februar März April Mai Juni Juli August September Oktober November Dezember",
    short: "Jan. Feb. März Apr. Mai Juni Juli Aug. Sept. Okt. Nov. Dez.",
  },
};

/** "2025-04" becomes "April 2025", or "Apr 2025" with the short style. */
export function formatMonth(value: string, locale: Locale, style: "long" | "short" = "long") {
  const [year, month] = value.split("-");
  return `${months[locale][style].split(" ")[Number(month) - 1]} ${year}`;
}

/** Months since year 0, for measuring distances. */
export function monthIndex(value: string) {
  const [year, month] = value.split("-").map(Number);
  return year * 12 + month - 1;
}
