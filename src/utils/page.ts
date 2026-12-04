/**
 * Uruchamia `init` przy każdym wejściu na stronę - także po nawigacji bez przeładowania
 * (ClientRouter). Przekazany `signal` jest przerywany tuż przed podmianą strony, więc
 * nasłuchy dodane z `{ signal }` same się sprzątają i nie dublują.
 */
export function onPage(init: (signal: AbortSignal) => void) {
  // bez routera (wersja do podglądu) zdarzenie astro:page-load nie przychodzi — startujemy od razu
  if (!document.querySelector('meta[name="astro-view-transitions-enabled"]')) {
    init(new AbortController().signal);
    return;
  }
  document.addEventListener("astro:page-load", () => {
    const ac = new AbortController();
    document.addEventListener("astro:before-swap", () => ac.abort(), { once: true });
    init(ac.signal);
  });
}
