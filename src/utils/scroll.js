const NAV_OFFSET = 84; // height of the sticky nav, so headings are not hidden under it

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Smooth scroll to the section with this id. Use it as: onClick={goTo('services')}
export const goTo = (id) => (e) => {
  e.preventDefault();
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const scrollable = root.scrollHeight > window.innerHeight + 2;

  if (!scrollable) {
    // The page sits inside a frame that does not scroll itself: let the browser do it.
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    return;
  }

  const top = id === 'top' ? 0 : NAV_OFFSET;
  const target = Math.max(0, Math.min(el.getBoundingClientRect().top + window.scrollY - top, root.scrollHeight - window.innerHeight));
  const start = window.scrollY;
  const dist = target - start;
  if (reduce || Math.abs(dist) < 2) {
    window.scrollTo({ top: target, left: 0, behavior: 'instant' });
    return;
  }
  const duration = Math.min(900, 400 + Math.abs(dist) * 0.25);
  const t0 = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - t0) / duration);
    window.scrollTo({ top: start + dist * easeInOut(p), left: 0, behavior: 'instant' });
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
