import { SITES, type Lang } from "./sites";
import pl, { type Dict } from "./pl";
import en from "./en";

export { SITES, type Lang };

export const LANG: Lang = import.meta.env.PUBLIC_LANG === "en" ? "en" : "pl";
export const OTHER_LANG: Lang = LANG === "pl" ? "en" : "pl";

const dictionaries: Record<Lang, Dict> = { pl, en };

export const t: Dict = dictionaries[LANG];

export const otherLangUrl = (pathname: string) =>
  new URL(pathname, SITES[OTHER_LANG]).toString();
