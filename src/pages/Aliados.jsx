import { Fragment, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import { Crumbs } from "../components/PageHero.jsx";
import { reduced } from "../hooks/useReveal.js";
import { SHOP, asset } from "../data/products.js";
import { ALLIES, ESSENTIAL, HERO_ALT, INTRO, KEYWORDS, OFFICIAL_URL, PILLARS, ROUTE, TESTIMONIALS, TRIPLE, YOUTH } from "../data/aliados.js";

const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22">
    <path d="M5 12h13m-5-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** "**bold**" markers in the official copy become <strong>. */
function Rich({ text }) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>));
}

/** Runs fn on every animation frame while scrolling/resizing (and once on mount). */
function useScrollFrame(fn) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      ref.current();
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
}

/** Wavy surface: a path two periods wide that slides sideways one period in a loop. */
function Surface({ className = "", fill, d = "M0 30Q150 0 300 30T600 30T900 30T1200 30V80H0Z" }) {
  return (
    <svg className={`alsurf ${className}`} viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} fill={fill} />
    </svg>
  );
}

/* ---------- Hero ---------- */
const DROPS = [
  { l: "12%", d: "5.2s", dl: "-.4s", s: "14px" },
  { l: "27%", d: "6.4s", dl: "-3.1s", s: "10px" },
  { l: "43%", d: "5.8s", dl: "-1.8s", s: "12px" },
  { l: "61%", d: "7s", dl: "-4.6s", s: "16px" },
  { l: "76%", d: "5.5s", dl: "-2.6s", s: "11px" },
  { l: "90%", d: "6.8s", dl: "-5.5s", s: "13px" },
];
const BUBBLES = [
  { "--s": "18px", "--l": "8%", "--d": "12s", "--dl": "-2s", "--dx": "24px" },
  { "--s": "30px", "--l": "34%", "--d": "16s", "--dl": "-9s", "--dx": "-26px" },
  { "--s": "12px", "--l": "52%", "--d": "10s", "--dl": "-5s", "--dx": "14px" },
  { "--s": "24px", "--l": "70%", "--d": "14s", "--dl": "-1s", "--dx": "-18px" },
  { "--s": "40px", "--l": "88%", "--d": "18s", "--dl": "-11s", "--dx": "20px" },
];

function Hero() {
  const [ripples, setRipples] = useState([]);
  const id = useRef(0);
  const last = useRef(0);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const splash = (e) => {
    const now = performance.now();
    if (e.type === "pointermove" && now - last.current < 260) return;
    last.current = now;
    const r = e.currentTarget.getBoundingClientRect();
    const key = ++id.current;
    setRipples((rs) => [...rs.slice(-7), { key, x: e.clientX - r.left, y: e.clientY - r.top }]);
    const t = setTimeout(() => {
      timers.current = timers.current.filter((x) => x !== t);
      setRipples((rs) => rs.filter((x) => x.key !== key));
    }, 1800);
    timers.current.push(t);
  };
  const toTank = () => document.getElementById("esencial")?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
  return (
    <section className="alhero" aria-labelledby="al-title" onPointerMove={splash} onPointerDown={splash}>
      <picture className="alhero__pic">
        <source media="(max-width: 760px)" srcSet={asset("al-hero-m.jpg")} />
        <img src={asset("al-hero.jpg")} alt={HERO_ALT} fetchpriority="high" />
      </picture>
      <div className="alhero__shade" aria-hidden="true" />
      <Header />
      {BUBBLES.map((b, i) => (
        <span key={i} className="bub" aria-hidden="true" style={b} />
      ))}
      <div className="aldrops" aria-hidden="true">
        {DROPS.map((d, i) => (
          <span key={i} style={{ "--l": d.l, "--d": d.d, "--dl": d.dl, "--s": d.s }}>
            <i />
            <b />
            <b />
          </span>
        ))}
        {ripples.map((r) => (
          <span key={r.key} className="alrip" style={{ left: r.x, top: r.y }}>
            <b />
            <b />
            <b />
          </span>
        ))}
      </div>
      <div className="alhero__in">
        <Crumbs items={[{ label: "Coca‑Cola AR", to: "/" }, { label: "Aliados por el agua" }]} />
        <p className="alhero__kicker">Una plataforma de acción colectiva</p>
        <h1 id="al-title" className="alhero__title">
          {["Aliados", "por el agua"].map((line, li) => (
            <span key={line} className="alhero__line">
              {[...line].map((c, i) => (
                <span key={i} aria-hidden="true" className={c === " " ? "sp" : ""} style={{ "--i": i + li * 8 }}>
                  {c === " " ? "\u00a0" : c}
                </span>
              ))}
              <span className="sr-only">{line}</span>
            </span>
          ))}
        </h1>
        <div className="alhero__cta">
          <button type="button" className="btn btn--white" onClick={toTank}>
            Conocé la iniciativa
            <Arrow />
          </button>
        </div>
      </div>
      <div className="alwaves" aria-hidden="true">
        <Surface className="alsurf--a" fill="rgba(43,168,224,.55)" />
        <Surface className="alsurf--b" fill="rgba(191,227,245,.6)" />
        <Surface className="alsurf--c" fill="#f2f9fd" />
      </div>
    </section>
  );
}

/* ---------- Intro + keywords ---------- */
const KeyIcon = ({ id }) => {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" };
  return (
    <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
      {id === "agua" && <path d="M24 5C16 16 11 22 11 29a13 13 0 0 0 26 0c0-7-5-13-13-24Zm-6 25a6 6 0 0 0 6 6" {...common} />}
      {id === "reciclaje" && (
        <>
          <path d="M17 12l6-6 6 6M23 6v14M33 28l5 9H26M38 37l-5 6M17 38H9l5-9M9 38l5 6M10 24l-4-8h8" {...common} />
        </>
      )}
      {id === "economia" && <path d="M7 38h34M12 38V26M22 38V18M32 38V10M12 20l10-8 10-5m0 0h-7m7 0v7" {...common} />}
    </svg>
  );
};

function Intro() {
  return (
    <section className="alsec alsec--pale" aria-labelledby="al-intro">
      <div className="alwrap">
        <p className="aleyebrow" data-reveal>
          Qué es Aliados
        </p>
        <h2 id="al-intro" className="alintro" data-reveal>
          {INTRO}
        </h2>
        <ul className="alkeys" aria-label="Tres propósitos de Aliados">
          {KEYWORDS.map((k, i) => (
            <li key={k.id} data-reveal style={{ "--k": i }}>
              <span className="alkeys__ico">
                <KeyIcon id={k.id} />
              </span>
              {k.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Water tank that fills as you scroll ---------- */
function Essential() {
  const sec = useRef(null);
  useScrollFrame(() => {
    const el = sec.current;
    if (!el) return;
    if (reduced()) {
      el.style.setProperty("--fill", "1");
      return;
    }
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = clamp((vh * 0.75 - r.top) / (r.height - vh * 0.1));
    el.style.setProperty("--fill", p.toFixed(4));
  });
  return (
    <section id="esencial" ref={sec} className="alsec alsec--tank" aria-labelledby="al-esencial" style={{ "--fill": 0 }}>
      <div className="alwrap altank">
        <div className="altank__stick">
          <div className="altank__vessel" aria-hidden="true">
            <div className="altank__water">
              <Surface className="alsurf--t1" fill="#2ba8e0" />
              <Surface className="alsurf--t2" fill="#6cc6ee" />
              <i style={{ "--l": "22%", "--d": "5s", "--dl": "-1s" }} />
              <i style={{ "--l": "50%", "--d": "7s", "--dl": "-4s" }} />
              <i style={{ "--l": "74%", "--d": "6s", "--dl": "-2.5s" }} />
            </div>
            <span className="altank__tick" style={{ "--t": "25%" }} />
            <span className="altank__tick" style={{ "--t": "50%" }} />
            <span className="altank__tick" style={{ "--t": "75%" }} />
            <span className="altank__shine" />
          </div>
          <p className="altank__cap" aria-hidden="true">
            <span>Agua para todos</span>
          </p>
        </div>
        <div className="altank__tx">
          <p className="aleyebrow aleyebrow--light" data-reveal>
            Nuestro compromiso
          </p>
          <h2 id="al-esencial" className="alh2" data-reveal>
            El agua es esencial
          </h2>
          {ESSENTIAL.map((p, i) => (
            <p key={i} className={`alpara${i === ESSENTIAL.length - 1 ? " alpara--hl" : ""}`} data-reveal>
              <Rich text={p} />
            </p>
          ))}
          <div className="alyouth" data-reveal>
            <strong className="alyouth__n">
              <span className="al-statin">{YOUTH.prefix}{YOUTH.value.toLocaleString("es-AR")}</span>
            </strong>
            <span className="alyouth__l">{YOUTH.label}</span>
            <small>{YOUTH.note}</small>
          </div>
        </div>
      </div>
      <Surface className="alsurf--edge" fill="#ffffff" />
    </section>
  );
}

/* ---------- Triple impact flip cards ---------- */
function Triple() {
  const [open, setOpen] = useState({});
  const toggle = (id) => setOpen((o) => ({ ...o, [id]: !o[id] }));
  return (
    <section className="alsec alsec--white" aria-labelledby="al-triple">
      <div className="alwrap">
        <p className="aleyebrow" data-reveal>
          Acciones que generan un
        </p>
        <h2 id="al-triple" className="alh2 alh2--ink" data-reveal>
          Triple impacto
        </h2>
        <p className="allead" data-reveal>
          Tocá cada tarjeta para ver un proyecto real.
        </p>
        <ul className="alflips">
          {TRIPLE.map((t, i) => (
            <li key={t.id} data-reveal style={{ "--tone": t.tone, "--k": i }}>
              <button type="button" className={`alflip${open[t.id] ? " is-flipped" : ""}`} aria-pressed={!!open[t.id]} onClick={() => toggle(t.id)}>
                <span className="alflip__in">
                  <span className="alflip__face alflip__front" aria-hidden={!!open[t.id]}>
                    <span className="alflip__n" aria-hidden="true">
                      {t.n}
                    </span>
                    <span className="alflip__drop" aria-hidden="true" />
                    <strong>{t.title}</strong>
                    <em>{t.short}</em>
                    <span className="alflip__hint" aria-hidden="true">
                      Ver proyecto
                      <Arrow />
                    </span>
                  </span>
                  <span className="alflip__face alflip__back" aria-hidden={!open[t.id]}>
                    <small>{t.project}</small>
                    <span>{t.text}</span>
                    <span className="alflip__hint" aria-hidden="true">
                      Volver
                    </span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Water route ---------- */
function Route() {
  const root = useRef(null);
  const [open, setOpen] = useState("salta");
  useScrollFrame(() => {
    const el = root.current;
    if (!el) return;
    const nodes = [...el.querySelectorAll(".alnode")];
    if (reduced()) {
      nodes.forEach((n) => n.classList.add("is-lit"));
      el.style.setProperty("--route", "1");
      return;
    }
    const line = window.innerHeight * 0.6;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--route", clamp((line - r.top) / r.height).toFixed(4));
    nodes.forEach((n) => n.classList.toggle("is-lit", n.getBoundingClientRect().top + 30 < line));
  });
  return (
    <section className="alsec alsec--route" aria-labelledby="al-ruta">
      <div className="alwrap">
        <p className="aleyebrow aleyebrow--light" data-reveal>
          La ruta del agua
        </p>
        <h2 id="al-ruta" className="alh2" data-reveal>
          De Salta a la Patagonia
        </h2>
        <p className="allead allead--light" data-reveal>
          Proyectos con organizaciones aliadas, de norte a sur. Un recorrido esquemático, no un mapa.
        </p>
        <ol className="alroute" ref={root} style={{ "--route": 0 }}>
          <li className="alroute__line" aria-hidden="true" />
          <li className="alroute__fill" aria-hidden="true" />
          {ROUTE.map((n, i) => (
            <li key={n.id} className="alnode" data-open={open === n.id ? "true" : "false"} data-side={i % 2 ? "r" : "l"}>
              <span className="alnode__dot" aria-hidden="true">
                <i />
              </span>
              <button type="button" id={`aln-${n.id}`} aria-expanded={open === n.id} aria-controls={`alp-${n.id}`} onClick={() => setOpen(open === n.id ? "" : n.id)}>
                <small>{String(i + 1).padStart(2, "0")}</small>
                <strong>{n.place}</strong>
                <em>{n.org}</em>
                <span className="alnode__plus" aria-hidden="true" />
              </button>
              <div id={`alp-${n.id}`} role="region" aria-labelledby={`aln-${n.id}`} className="alnode__panel">
                <p>{n.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Pillars + allies marquee ---------- */
const PillarIcon = ({ id }) => {
  const c = { fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" };
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
      {id === "envases" && <path d="M19 6h10v6l4 6v22a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3V18l4-6ZM15 26h18" {...c} />}
      {id === "agua" && <path d="M24 5C16 16 11 22 11 29a13 13 0 0 0 26 0c0-7-5-13-13-24Z" {...c} />}
      {id === "empoderamiento" && <path d="M10 40V22M24 40V12M38 40V28M6 40h36" {...c} />}
    </svg>
  );
};

function Pillars() {
  const row = [...ALLIES, ...ALLIES];
  return (
    <section className="alsec alsec--pale alsec--pillars" aria-labelledby="al-pilares">
      <div className="alwrap">
        <p className="aleyebrow" data-reveal>
          Tres pilares
        </p>
        <h2 id="al-pilares" className="alh2 alh2--ink" data-reveal>
          Lo que nos une
        </h2>
        <ul className="alpillars">
          {PILLARS.map((p, i) => (
            <li key={p.id} data-reveal style={{ "--k": i }}>
              <span className="alpillars__ico">
                <PillarIcon id={p.id} />
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="alallies">
        <p className="alallies__t">Organizaciones aliadas</p>
        <ul className="sr-only">
          {ALLIES.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        <div className="almq" aria-hidden="true">
          <div className="almq__t">
            {[0, 1].map((k) => (
              <span key={k}>
                {row.map((a, i) => (
                  <span key={i}>
                    {a}
                    <em />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
function Testimonials() {
  return (
    <section className="alsec alsec--white" aria-labelledby="al-test">
      <div className="alwrap">
        <p className="aleyebrow" data-reveal>
          Las personas detrás del agua
        </p>
        <h2 id="al-test" className="alh2 alh2--ink" data-reveal>
          Testimonios
        </h2>
        <ul className="altest">
          <li className="altest__aside" data-reveal>
            <span className="altest__rings" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <p>Historias de quienes viven este cambio en su comunidad.</p>
          </li>
          {TESTIMONIALS.map((t, i) => (
            <li key={t.id} data-reveal style={{ "--k": i }}>
              <figure className="altcard">
                <div className="altcard__img">
                  <img src={asset(t.img)} alt={t.alt} loading="lazy" width="640" height="800" />
                </div>
                <figcaption>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                  <a className="btn btn--red" href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">
                    Ver testimonio<span className="sr-only"> de {t.name} (se abre en una pestaña nueva)</span>
                    <Arrow />
                  </a>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Closing ---------- */
function Closing() {
  return (
    <section className="alsec alsec--close" aria-labelledby="al-close">
      <div className="alclose__bg" aria-hidden="true" style={{ backgroundImage: `url(${asset("al-agua.jpg")})` }} />
      <div className="alwrap alclose">
        <h2 id="al-close" className="alh2 alh2--big" data-reveal>
          Cada gota cuenta.
        </h2>
        <p className="allead allead--light" data-reveal>
          Seguí conociendo lo que hacemos por el agua, las personas y el planeta.
        </p>
        <div className="alclose__cta" data-reveal>
          <Link className="btn btn--white" to="/sustainability">
            Sustentabilidad
            <Arrow />
          </Link>
          <Link className="btn btn--line" to="/social">
            Social
          </Link>
          <a className="btn btn--line" href={SHOP}>
            Tienda online
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Aliados() {
  return (
    <>
      <Hero />
      <Intro />
      <Essential />
      <Triple />
      <Route />
      <Pillars />
      <Testimonials />
      <Closing />
    </>
  );
}
