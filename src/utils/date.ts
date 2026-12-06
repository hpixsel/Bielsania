import { LANG } from "../i18n";

const ROMAN = [
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
  "XII",
];

const MONTHS_EN = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const monthName = (month: number) =>
  LANG === "en" ? MONTHS_EN[month] : ROMAN[month];

export function formatMonthYear(ts: number): string {
  const d = new Date(ts);
  return `${monthName(d.getMonth())} ${d.getFullYear()}`;
}

export function formatDate(ts: number): string {
  const d = new Date(ts);
  return `${d.getDate()} ${monthName(d.getMonth())} ${d.getFullYear()}`;
}

export function year(ts: number): number {
  return new Date(ts).getFullYear();
}

export function targImg(p: string): string {
  return new URL(p, "https://x/targi/").pathname;
}

export function targThumb(p: string): string {
  const name = targImg(p)
    .split("/")
    .pop()!
    .replace(/\.[^.]+$/, "");
  return `/events/thumbs/${name}.webp`;
}
