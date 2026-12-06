export const LANGS = ["pl", "en"] as const;
export type Lang = (typeof LANGS)[number];

export const SITES: Record<Lang, string> = {
  pl: "https://bielsania.pl",
  en: "https://bielsania.com",
};
