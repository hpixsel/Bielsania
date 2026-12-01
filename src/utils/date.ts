const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

/** "X 2025" - miesiąc rzymski jak na PRL-owskich datownikach */
export function romanMonthYear(ts: number): string {
  const d = new Date(ts);
  return `${ROMAN[d.getMonth()]} ${d.getFullYear()}`;
}

/** "28 VIII 2026" */
export function romanDate(ts: number): string {
  const d = new Date(ts);
  return `${d.getDate()} ${ROMAN[d.getMonth()]} ${d.getFullYear()}`;
}

export function year(ts: number): number {
  return new Date(ts).getFullYear();
}

/** Ścieżki zdjęć targów w treści są względne do /targi/ (np. "../events/PGA1.jpg") */
export function targImg(p: string): string {
  return new URL(p, "https://x/targi/").pathname;
}

/** Lekka miniatura zdjęcia z targów (public/events/thumbs/*.webp) */
export function targThumb(p: string): string {
  const name = targImg(p).split("/").pop()!.replace(/\.[^.]+$/, "");
  return `/events/thumbs/${name}.webp`;
}
