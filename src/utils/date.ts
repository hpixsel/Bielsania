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

export function romanMonthYear(ts: number): string {
  const d = new Date(ts);
  return `${ROMAN[d.getMonth()]} ${d.getFullYear()}`;
}

export function romanDate(ts: number): string {
  const d = new Date(ts);
  return `${d.getDate()} ${ROMAN[d.getMonth()]} ${d.getFullYear()}`;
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
