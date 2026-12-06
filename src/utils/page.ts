export function onPage(init: (signal: AbortSignal) => void) {
  if (!document.querySelector('meta[name="astro-view-transitions-enabled"]')) {
    init(new AbortController().signal);
    return;
  }
  document.addEventListener("astro:page-load", () => {
    const ac = new AbortController();
    document.addEventListener("astro:before-swap", () => ac.abort(), {
      once: true,
    });
    init(ac.signal);
  });
}
