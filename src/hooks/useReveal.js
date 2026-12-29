import { useEffect } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Adds the "in" class to every [data-reveal] element once it enters the viewport.
// Pass the current route (any value that changes per page) so new pages get observed too.
export default function useReveal(routeKey) {
  useEffect(() => {
    const els = [...document.querySelectorAll("[data-reveal]:not(.in)")];
    els.forEach((el, i) => el.style.setProperty("--ri", String(i % 6)));
    if (reduced() || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    // Safety net: anything already inside the viewport after 1.5 s is revealed even if the observer never fires.
    const safety = setTimeout(() => {
      els.forEach((el) => {
        if (!el.classList.contains("in") && el.getBoundingClientRect().top < window.innerHeight) el.classList.add("in");
      });
    }, 1500);
    return () => {
      io.disconnect();
      clearTimeout(safety);
    };
  }, [routeKey]);
}

export { reduced };
