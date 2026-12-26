const section = document.querySelector<HTMLElement>('.timeline');
const events = Array.from(document.querySelectorAll<HTMLElement>('.event'));
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

function film(): void {
  const half = innerHeight / 2;
  for (const el of events) {
    const r = el.getBoundingClientRect();
    const d = Math.min(1, Math.abs(r.top + r.height / 2 - half) / half);
    el.style.transform = `scale(${1.1 - 0.35 * d})`;
    el.style.opacity = String(1 - 0.4 * d);
  }
}

if (section && !still) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry?.isIntersecting) {
        addEventListener('scroll', film, { passive: true });
        addEventListener('resize', film, { passive: true });
      } else {
        removeEventListener('scroll', film);
        removeEventListener('resize', film);
      }
      film();
    },
    { rootMargin: '100% 0px', threshold: 0 },
  );
  observer.observe(section);
}
export {};
