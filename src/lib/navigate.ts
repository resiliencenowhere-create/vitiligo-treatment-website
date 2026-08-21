/** Lightweight SPA navigation without a router library. */

/** Scroll so a section's hero (title + banner) sits near visual center. */
export function scrollToHash(hash: string, behavior: ScrollBehavior = 'smooth') {
  if (!hash || hash === '#') return;

  const section = document.querySelector(hash);
  if (!(section instanceof HTMLElement)) return;

  const hero = section.querySelector('[data-section-hero]');
  const target = hero instanceof HTMLElement ? hero : section;
  const navOffset = 96;
  const rect = target.getBoundingClientRect();
  const absoluteTop = window.scrollY + rect.top;
  const height = Math.max(rect.height, 1);
  const vh = window.innerHeight;

  // Center the hero block; if taller than the viewport, keep the title below the navbar.
  let top = absoluteTop - (vh - height) / 2;
  top = Math.min(top, absoluteTop - navOffset);
  top = Math.max(0, top);

  window.scrollTo({ top, behavior });
}

export function navigate(to: string) {
  const url = new URL(to, window.location.origin);
  const next = url.pathname + url.search + url.hash;
  const current = window.location.pathname + window.location.search + window.location.hash;
  if (current === next) {
    if (url.hash) {
      scrollToHash(url.hash);
    }
    return;
  }
  window.history.pushState({}, '', next);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function usePathname(setPath: (path: string) => void) {
  const onPop = () => setPath(window.location.pathname);
  window.addEventListener('popstate', onPop);
  return () => window.removeEventListener('popstate', onPop);
}
