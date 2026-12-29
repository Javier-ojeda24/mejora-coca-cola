import { useEffect } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Adds the "in" class to every [data-reveal] element once it enters the viewport.
// Pass the current route (any value that changes per page) so new pages get observed too.
// Elements mounted later on the same route (age gate, survey form, ...) are picked up by a MutationObserver on #main.
export default function useReveal(routeKey) {
  useEffect(() => {
    const els = [...document.querySelectorAll("[data-reveal]:not(.in)")];
    els.forEach((el, i) => el.style.setProperty("--ri", String(i % 6)));
    const direct = reduced() || !("IntersectionObserver" in window);
    if (direct) els.forEach((el) => el.classList.add("in"));
    const io = direct
      ? null
      : new IntersectionObserver(
          (entries) =>
            entries.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add("in");
                io.unobserve(e.target);
              }
            }),
          { threshold: 0.12 }
        );
    if (io) els.forEach((el) => io.observe(el));

    // Safety net: anything already inside the viewport after 1.5 s is revealed even if the observer never fires.
    const late = [];
    const safety = io
      ? setTimeout(() => {
          [...els, ...late].forEach((el) => {
            if (!el.classList.contains("in") && el.getBoundingClientRect().top < window.innerHeight) el.classList.add("in");
          });
        }, 1500)
      : 0;

    // Reveal nodes that appear after the first pass.
    const main = document.getElementById("main");
    let mo = null;
    if (main && typeof MutationObserver !== "undefined") {
      mo = new MutationObserver((records) => {
        const fresh = [];
        for (const r of records) {
          r.addedNodes.forEach((n) => {
            if (n.nodeType !== 1) return;
            if (n.matches("[data-reveal]:not(.in)")) fresh.push(n);
            n.querySelectorAll("[data-reveal]:not(.in)").forEach((d) => fresh.push(d));
          });
        }
        if (!fresh.length) return;
        [...new Set(fresh)].forEach((el, i) => {
          el.style.setProperty("--ri", String(i % 6));
          if (io) {
            io.observe(el);
            late.push(el);
          } else el.classList.add("in");
        });
      });
      mo.observe(main, { childList: true, subtree: true });
    }

    return () => {
      if (io) io.disconnect();
      if (mo) mo.disconnect();
      clearTimeout(safety);
    };
  }, [routeKey]);
}

export { reduced };
