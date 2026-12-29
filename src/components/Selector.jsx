import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { BRANDS, SHOP } from "../data/products.js";
import { reduced } from "../hooks/useReveal.js";
import Header from "./Header.jsx";

const SWAP_MS = 420; // time the old bottle takes to leave before the new one drops in
const WORD_MAX = 330;

/** Condensation drops that slide down the cold bottle. */
const DROPS = [
  { x: -26, t: 34, dl: 1.0 },
  { x: 18, t: 42, dl: 1.8 },
  { x: -6, t: 30, dl: 2.6 },
  { x: 30, t: 55, dl: 3.2 },
  { x: -34, t: 58, dl: 4.0 },
].map((d) => ({ "--x": `${d.x}px`, "--t": `${d.t}%`, "--dl": `${d.dl}s` }));

/** Falling snow: small crisp flakes in front, a few big soft ones for depth. */
function makeFlakes(count) {
  return Array.from({ length: count }, (_, i) => {
    const far = i % 5 === 0; // every 5th flake is big, blurred and slow
    const size = far ? 12 + Math.random() * 10 : 3 + Math.random() * 6;
    const dur = far ? 14 + Math.random() * 6 : 8 + Math.random() * 7;
    return {
      "--s": `${size.toFixed(1)}px`,
      "--l": `${(Math.random() * 100).toFixed(1)}%`,
      "--d": `${dur.toFixed(1)}s`,
      "--dl": `${(-Math.random() * 16).toFixed(1)}s`,
      "--dx": `${((Math.random() - 0.5) * 120).toFixed(0)}px`,
      "--o": (far ? 0.35 : 0.55 + Math.random() * 0.4).toFixed(2),
      "--b": far ? "3px" : "0px",
    };
  });
}

/**
 * Full-screen product selector (home hero and every brand page hero).
 *  products  list of { name, big, tag, desc, bg, ink, glow, img, b? }
 *  heading   node rendered at the top-left (title / breadcrumb)
 *  brandTabs show the brand tabs (home only; needs product.b = index in BRANDS)
 *  ctaLabel/ctaHref  primary button
 *  waveFill  colour of the curve at the bottom (match the next section)
 *  header    render the site <Header /> on top (default true; false when the selector is not the first thing on the page)
 *  className extra class (e.g. "pick--brand" lets the hero grow with a taller heading)
 * Remount it (key=...) when `products` changes.
 */
export default function Selector({ products, heading, brandTabs = false, label = "Elegí tu bebida", ctaLabel = "Comprar ahora", ctaHref = SHOP, waveFill = "#0b0b0b", className = "", header = true }) {
  const N = products.length;
  // cur   = the selected product: drives colours, tabs, rail (they change instantly and cross-fade).
  // shown = the product on screen: bottle, copy and giant word swap half-way through the transition.
  const [cur, setCur] = useState(0);
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState(() => (reduced() ? "idle" : "pre")); // idle | out | pre. Starts "pre": the first bottle waits above until the section is on screen.

  const curRef = useRef(0);
  const busy = useRef(false);
  const pending = useRef(null); // latest target clicked while a transition was running
  const userActed = useRef(false);
  const [said, setSaid] = useState("");
  const lastTouch = useRef(Date.now());
  const timers = useRef([]);
  const rootRef = useRef(null);
  const bigRef = useRef(null);
  const bigBoxRef = useRef(null);
  const tabsRef = useRef(null);
  const indRef = useRef(null);
  const flakes = useMemo(() => makeFlakes(20), []);

  const p = products[cur];
  const s = products[shown];

  const later = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timers.current.push(id);
  };

  const go = useCallback(
    (target) => {
      const i = (target + N) % N;
      if (i === curRef.current) {
        pending.current = null;
        return;
      }
      if (busy.current) {
        pending.current = i; // keep only the latest click; it runs when the transition ends
        return;
      }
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
          const q = pending.current;
          pending.current = null;
          if (q !== null) go(q);
        }, 650);
      }, SWAP_MS);
    },
    [N]
  );

  const poke = () => {
    lastTouch.current = Date.now();
  };
  const goUser = (i) => {
    userActed.current = true;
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

  // Intro: the first bottle drops in from above the first time the section is on screen (not parked in place).
  useEffect(() => {
    const root = rootRef.current;
    const release = () => later(() => setPhase((ph) => (ph === "pre" ? "idle" : ph)), 120);
    if (!root || reduced() || typeof IntersectionObserver !== "function") {
      setPhase((ph) => (ph === "pre" ? "idle" : ph));
      return undefined;
    }
    const io = new IntersectionObserver(
      ([en]) => {
        if (!en.isIntersecting) return;
        io.disconnect();
        release();
      },
      { threshold: 0.3 }
    );
    io.observe(root);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(fitWord, [shown, fitWord]);
  // Announce the product only after a user action (the auto-rotating block itself is not a live region).
  useEffect(() => {
    if (userActed.current) setSaid(`${products[shown].name}, ${shown + 1} de ${N}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown]);
  useLayoutEffect(() => {
    if (brandTabs) moveIndicator();
  }, [cur, brandTabs, moveIndicator]);

  useEffect(() => {
    const onResize = () => {
      fitWord();
      if (brandTabs) moveIndicator();
    };
    const onKey = (e) => {
      const t = e.target;
      if (t.closest && t.closest("input, textarea, select")) return;
      // Global arrows only when focus is inside the selector or on the page body.
      if (t !== document.body && !(root && root.contains(t))) return;
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key === "ArrowRight") goUser(curRef.current + 1);
      if (e.key === "ArrowLeft") goUser(curRef.current - 1);
    };
    let startX = null;
    const root = rootRef.current;
    let focusIn = false;
    let inView = true;
    const onFocusIn = () => {
      focusIn = true;
    };
    const onFocusOut = (e) => {
      if (!root.contains(e.relatedTarget)) focusIn = false;
    };
    const onCancel = () => {
      startX = null;
    };
    const io = typeof IntersectionObserver === "function" ? new IntersectionObserver(([en]) => (inView = en.isIntersecting), { threshold: 0.25 }) : null;
    if (io) io.observe(root);
    root.addEventListener("focusin", onFocusIn);
    root.addEventListener("focusout", onFocusOut);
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
    window.addEventListener("pointercancel", onCancel);
    // Autoplay: pauses on hover, while focus is inside, when out of view, and for 7 s after any interaction.
    const auto =
      reduced() || N < 2
        ? null
        : setInterval(() => {
            if (!document.hidden && inView && !focusIn && Date.now() - lastTouch.current > 7000 && !root.matches(":hover")) {
              userActed.current = false;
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
      window.removeEventListener("pointercancel", onCancel);
      root.removeEventListener("focusin", onFocusIn);
      root.removeEventListener("focusout", onFocusOut);
      if (io) io.disconnect();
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
      {header && <Header />}
      <p className="sr-only" role="status" aria-live="polite">
        {said}
      </p>

      <p className={`pick__big${swapping ? " is-swap" : ""}`} aria-hidden="true" ref={bigBoxRef}>
        <span ref={bigRef}>{s.big}</span>
      </p>

      <div className="pick__snow" aria-hidden="true">
        {flakes.map((style, i) => (
          <i key={i} style={style} />
        ))}
      </div>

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

        <div className={`pick__info${swapping ? " is-swap" : ""}`}>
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
          <span className="pick__floor" aria-hidden="true" />
          {/* key = shown product: the drops start over with every new drink */}
          <div className={`pick__drops${swapping ? " is-out" : ""}`} key={`dr${shown}`} aria-hidden="true">
            {DROPS.map((style, i) => (
              <i key={i} style={style} />
            ))}
          </div>
          <div className={`can${phase === "out" ? " is-out" : ""}${phase === "pre" ? " is-pre" : ""}`}>
            <img src={s.img} alt={`Producto ${s.name}`} />
          </div>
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
