import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { BRANDS, SHOP } from "../data/products.js";
import { reduced } from "../hooks/useReveal.js";
import Header from "./Header.jsx";

const SWAP_MS = 420; // time the old bottle takes to leave before the new one drops in
const WORD_MAX = 330;

function makeBubbles(count) {
  return Array.from({ length: count }, () => {
    const size = 8 + Math.random() * 26;
    const dur = 7 + Math.random() * 8;
    return {
      "--s": `${size.toFixed(1)}px`,
      "--l": `${(Math.random() * 100).toFixed(1)}%`,
      "--d": `${dur.toFixed(1)}s`,
      "--dl": `${(-Math.random() * 15).toFixed(1)}s`,
      "--dx": `${((Math.random() - 0.5) * 60).toFixed(0)}px`,
    };
  });
}

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h13m-5-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Full-screen product selector (home hero and every brand page hero).
 *  products  list of { name, big, tag, desc, bg, ink, glow, img, b? }
 *  heading   node rendered at the top-left (title / breadcrumb)
 *  brandTabs show the brand tabs (home only; needs product.b = index in BRANDS)
 *  ctaLabel/ctaHref  primary button
 *  waveFill  colour of the curve at the bottom (match the next section)
 *  className extra class (e.g. "pick--brand" lets the hero grow with a taller heading)
 * Remount it (key=...) when `products` changes.
 */
export default function Selector({ products, heading, brandTabs = false, label = "Elegí tu bebida", ctaLabel = "Comprar ahora", ctaHref = SHOP, waveFill = "#0b0b0b", className = "" }) {
  const N = products.length;
  // cur   = the selected product: drives colours, tabs, rail (they change instantly and cross-fade).
  // shown = the product on screen: bottle, copy and giant word swap half-way through the transition.
  const [cur, setCur] = useState(0);
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState("idle"); // idle | out | pre

  const curRef = useRef(0);
  const busy = useRef(false);
  const lastTouch = useRef(Date.now());
  const timers = useRef([]);
  const rootRef = useRef(null);
  const bigRef = useRef(null);
  const bigBoxRef = useRef(null);
  const tabsRef = useRef(null);
  const indRef = useRef(null);
  const bubbles = useMemo(() => makeBubbles(16), []);

  const p = products[cur];
  const s = products[shown];

  const later = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timers.current.push(id);
  };

  const go = useCallback(
    (target) => {
      const i = (target + N) % N;
      if (i === curRef.current || busy.current) return;
      curRef.current = i;
      setCur(i);
      if (reduced()) {
        setShown(i);
        return;
      }
      busy.current = true;
      setPhase("out");
      later(() => {
        setShown(i);
        setPhase("pre");
        // Let the browser paint the off-screen "pre" pose once, then release it so the bottle drops in.
        // A timer (not requestAnimationFrame) so a background tab can never leave the bottle stuck invisible.
        later(() => setPhase("idle"), 60);
        later(() => {
          busy.current = false;
        }, 650);
      }, SWAP_MS);
    },
    [N]
  );

  const poke = () => {
    lastTouch.current = Date.now();
  };
  const goUser = (i) => {
    go(i);
    poke();
  };

  // Giant background word: shrink to fit its box.
  const fitWord = useCallback(() => {
    const el = bigRef.current;
    const box = bigBoxRef.current;
    if (!el || !box) return;
    el.style.fontSize = `${WORD_MAX}px`;
    const limit = box.clientWidth * 0.94;
    if (el.scrollWidth > limit) el.style.fontSize = `${Math.floor((WORD_MAX * limit) / el.scrollWidth)}px`;
  }, []);

  // Sliding indicator behind the active brand tab.
  const moveIndicator = useCallback(() => {
    const tabs = tabsRef.current;
    const ind = indRef.current;
    if (!tabs || !ind) return;
    const tab = tabs.querySelectorAll(".pick__tab")[products[curRef.current].b];
    if (!tab) return;
    const first = !ind.dataset.placed;
    if (first) ind.style.transition = "none"; // place it without animating in from zero width
    ind.style.width = `${tab.offsetWidth}px`;
    ind.style.transform = `translateX(${tab.offsetLeft}px)`;
    if (first) {
      ind.dataset.placed = "1";
      void ind.offsetWidth;
      ind.style.transition = "";
    }
  }, [products]);

  useLayoutEffect(fitWord, [shown, fitWord]);
  useLayoutEffect(() => {
    if (brandTabs) moveIndicator();
  }, [cur, brandTabs, moveIndicator]);

  useEffect(() => {
    const onResize = () => {
      fitWord();
      if (brandTabs) moveIndicator();
    };
    const onKey = (e) => {
      if (e.target.closest && e.target.closest("input, textarea, select")) return;
      if (e.key === "ArrowRight") goUser(curRef.current + 1);
      if (e.key === "ArrowLeft") goUser(curRef.current - 1);
    };
    let startX = null;
    const root = rootRef.current;
    const onDown = (e) => {
      startX = e.clientX;
    };
    const onUp = (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 60) goUser(curRef.current + (dx < 0 ? 1 : -1));
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    root.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    // Autoplay: pauses on hover, and for 7 s after any interaction.
    const auto =
      reduced() || N < 2
        ? null
        : setInterval(() => {
            if (!document.hidden && Date.now() - lastTouch.current > 7000 && !root.matches(":hover")) {
              go(curRef.current + 1);
              lastTouch.current = Date.now() - 3000;
            }
          }, 4200);
    // Layout may settle after mount.
    const settle = setTimeout(onResize, 300);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
      root.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      if (auto) clearInterval(auto);
      clearTimeout(settle);
      timers.current.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const swapping = phase === "out";
  const hideTag = !s.tag || s.name.toLowerCase().includes(s.tag.toLowerCase());

  return (
    <section className={`pick ${className}`.trim()} ref={rootRef} aria-label={label} style={{ "--bg": p.bg, "--ink": p.ink, "--glow": p.glow }}>
      <Header />

      <p className={`pick__big${swapping ? " is-swap" : ""}`} aria-hidden="true" ref={bigBoxRef}>
        <span ref={bigRef}>{s.big}</span>
      </p>

      {bubbles.map((style, i) => (
        <span key={i} className="bub" aria-hidden="true" style={style} />
      ))}

      <div className="pick__inner">
        <div className="pick__head">
          {heading}
          {brandTabs && (
            <div className="pick__tabs" role="tablist" aria-label="Marcas" ref={tabsRef}>
              <span className="pick__ind" ref={indRef} aria-hidden="true" />
              {BRANDS.map((b, i) => (
                <button
                  key={b.id}
                  type="button"
                  role="tab"
                  className="pick__tab"
                  aria-selected={i === p.b}
                  style={{ "--c": products.find((x) => x.b === i).bg }}
                  onClick={() => goUser(products.findIndex((x) => x.b === i))}
                >
                  <i className="dot" aria-hidden="true" />
                  <span>{b.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={`pick__info${swapping ? " is-swap" : ""}`} aria-live="polite">
          <p className="pick__count">
            {String(shown + 1).padStart(2, "0")} / {N}
          </p>
          <h2 className="pick__name">{s.name}</h2>
          <p className="pick__tag" hidden={hideTag}>
            {s.tag}
          </p>
          {s.desc && <p className="pick__desc">{s.desc}</p>}
          {s.formats?.length > 0 && (
            <ul className="pick__formats" aria-label="Formatos">
              {s.formats.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          )}
          <a className="btn btn--ink" href={ctaHref}>
            {ctaLabel}
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h13m-5-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        <div className="pick__stage">
          <span className="pick__disc" aria-hidden="true" />
          <span className="pick__ring" aria-hidden="true" />
          <span className="pick__ring" aria-hidden="true" />
          <span className="pick__ring" aria-hidden="true" />
          <span className="pick__floor" aria-hidden="true" />
          {N > 1 && (
            <button className="pick__arrow pick__arrow--prev" type="button" aria-label="Producto anterior" onClick={() => goUser(cur - 1)}>
              <Arrow />
            </button>
          )}
          <div className={`can${phase === "out" ? " is-out" : ""}${phase === "pre" ? " is-pre" : ""}`}>
            <img src={s.img} alt={`Producto ${s.name}`} />
          </div>
          {N > 1 && (
            <button className="pick__arrow pick__arrow--next" type="button" aria-label="Producto siguiente" onClick={() => goUser(cur + 1)}>
              <Arrow />
            </button>
          )}
        </div>

        {N > 1 && (
          <div className="pick__rail" aria-label="Todos los productos">
            {products.map((x, i) => (
              <button
                key={x.id || x.name}
                type="button"
                className={`lid${i === cur ? " is-on" : ""}`}
                style={{ background: x.bg }}
                aria-label={x.name}
                aria-pressed={i === cur}
                onClick={() => goUser(i)}
              >
                <img alt="" src={x.img} />
              </button>
            ))}
          </div>
        )}
      </div>

      <svg className="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90V28C300 90 1140 90 1440 28V90Z" fill={waveFill} />
      </svg>
    </section>
  );
}
