import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Header from "../components/Header.jsx";
import { Crumbs } from "../components/PageHero.jsx";
import { reduced } from "../hooks/useReveal.js";
import XmArt from "../components/XmArt.jsx";
import { SHOP, SITE, asset } from "../data/products.js";
import { CARD_MESSAGES, CARD_THEMES, MARQUEE, MOMENTS, OFFICIAL_NAVIDAD, PROMO_VASOS, REGALO, TIMELINE } from "../data/navidad.js";

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22">
    <path d="M5 12h13m-5-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// url() inside a CSS custom property resolves against the stylesheet, so hand it an absolute URL.
const logoUrl = () => new URL(asset("logo-cocacola.svg"), document.baseURI).href;

/** Deterministic pseudo-random flakes (same snow on every render, no layout jitter). */
function makeFlakes(n, seed) {
  let s = seed;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: n }, () => ({
    "--x": `${(r() * 100).toFixed(1)}%`,
    "--y": `${(r() * 100).toFixed(1)}%`,
    "--s": `${(3 + r() * 6).toFixed(1)}px`,
    "--d": `${(9 + r() * 10).toFixed(1)}s`,
    "--dl": `${(-r() * 18).toFixed(1)}s`,
    "--sw": `${(r() * 80 - 40).toFixed(0)}px`,
    "--o": (0.35 + r() * 0.65).toFixed(2),
  }));
}

function Snow({ n = 40, seed = 7 }) {
  const flakes = useMemo(() => makeFlakes(n, seed), [n, seed]);
  return (
    <div className="xmsnow" aria-hidden="true">
      {flakes.map((f, i) => (
        <i key={i} style={f} />
      ))}
    </div>
  );
}

const BULBS = 15;
/** String of lights: a festoon wire with bulbs hanging at the low point of each swag. */
function Lights() {
  const wire = Array.from({ length: BULBS }, (_, i) => {
    const a = (i * 1000) / BULBS;
    const b = ((i + 1) * 1000) / BULBS;
    return `${i === 0 ? `M${a} 4` : ""}Q${(a + b) / 2} 44 ${b} 4`;
  }).join("");
  return (
    <div className="xmlights" aria-hidden="true">
      <svg viewBox="0 0 1000 60" preserveAspectRatio="none">
        <path d={wire} fill="none" stroke="#1b1b1b" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      {Array.from({ length: BULBS }, (_, i) => (
        <b key={i} style={{ "--l": `${((i + 0.5) / BULBS) * 100}%`, "--i": i }} />
      ))}
    </div>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const toCards = () => document.getElementById("tarjeta")?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
  const toPromos = () => document.getElementById("promos")?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
  return (
    <section className="xmhero" aria-labelledby="xm-title">
      <picture className="xmhero__pic">
        <source media="(max-width: 760px)" srcSet={asset("xmas-banner-m.jpg")} />
        <img src={asset("xmas-banner.jpg")} alt="Una familia brinda con vasos de Coca‑Cola alrededor de una mesa de Navidad" fetchpriority="high" />
      </picture>
      <div className="xmhero__shade" aria-hidden="true" />
      <Header />
      <Lights />
      <Snow n={46} seed={11} />
      <div className="xmorns" aria-hidden="true">
        <span style={{ "--l": "3%", "--h": "92px", "--c": "#ffd166", "--dl": "0s" }} />
        <span style={{ "--l": "21%", "--h": "150px", "--c": "#fff6e5", "--dl": "-1.4s" }} />
        <span style={{ "--l": "34%", "--h": "70px", "--c": "#0b8a45", "--dl": "-.7s" }} />
      </div>
      <div className="xmhero__in">
        <Crumbs items={[{ label: "Coca‑Cola AR", to: "/" }, { label: "Navidad" }]} />
        <p className="xmhero__kicker">Fiestas 2026</p>
        <h1 id="xm-title" className="xmhero__title">
          {["¡Llegaron", "las", "fiestas!"].map((w, i) => (
            <span key={w}>
              <span style={{ "--w": i }}>{w}</span>
              {i < 2 ? " " : null}
            </span>
          ))}
        </h1>
        <p className="xmhero__lead">Llegó la temporada de fiestas y sobran motivos para disfrutarlas juntos.</p>
        <div className="xmhero__cta">
          <button type="button" className="btn btn--white" onClick={toCards}>
            Armá tu tarjeta
            <Arrow />
          </button>
          <button type="button" className="btn btn--line" onClick={toPromos}>
            Ver las promos
          </button>
        </div>
      </div>
      <svg className="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90V40C240 0 480 80 720 50S1200 0 1440 40V90Z" fill="#fff6e5" />
      </svg>
    </section>
  );
}

function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="xmmq" aria-hidden="true">
      <div className="xmmq__t">
        {[0, 1].map((k) => (
          <span key={k}>
            {row.map((w, i) => (
              <span key={i}>
                {w}
                <em>✶</em>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- The toast ---------- */
function Toast() {
  const [on, setOn] = useState(false);
  const [count, setCount] = useState(0);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const cheers = () => {
    clearTimeout(timer.current);
    setOn(true);
    setCount((c) => c + 1);
    timer.current = setTimeout(() => setOn(false), 1300);
  };
  return (
    <div className={`xmtoast${on ? " is-on" : ""}`}>
      <div className="xmtoast__frame">
        <span className="xmtoast__ring" aria-hidden="true" />
        <div className="xmtoast__photo">
          <img src={asset("xm-mesa.jpg")} alt="Una familia comparte la cena: el papá, la hija y la mamá sonríen alrededor de la mesa con una botella de Coca‑Cola Zero y vasos con hielo" loading="lazy" />
        </div>
        <div className="xmtoast__inset">
          <div className="xmtoast__clink">
            <img src={asset("xm-brindis.jpg")} alt="Dos botellas de Coca‑Cola Zero brindan entre sí" loading="lazy" />
          </div>
          <div key={count} className="xmtoast__burst" aria-hidden="true">
            {Array.from({ length: 10 }, (_, i) => (
              <i key={i} style={{ "--a": `${i * 36}deg` }} />
            ))}
          </div>
        </div>
        <p className="xmtoast__say" aria-hidden="true">
          ¡Salud!
        </p>
      </div>
      <button type="button" className="btn btn--red" onClick={cheers}>
        ¡Brindemos!
      </button>
      <p className="xmtoast__count" aria-live="polite">
        {count === 0 ? "Tocá el botón para brindar." : `¡Salud! Llevamos ${count} brindis.`}
      </p>
    </div>
  );
}

function Mesa() {
  return (
    <section className="xmsec xmsec--cream" aria-labelledby="xm-mesa">
      <div className="xmwrap xmmesa">
        <div>
          <p className="xmeyebrow" data-reveal>
            Esperaste las fiestas todo el año
          </p>
          <h2 id="xm-mesa" className="xmh2" data-reveal>
            Disfrutémoslas juntos.
          </h2>
          <p className="xmlead" data-reveal>
            Descubrí todas las maneras para celebrar durante esta temporada con Coca‑Cola. Empieza por lo más simple: levantar el vaso con los tuyos.
          </p>
          <ol className="xmmoments">
            {MOMENTS.map((m) => (
              <li key={m.n} data-reveal>
                <b>{m.n}</b>
                <div>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div data-reveal>
          <Toast />
        </div>
      </div>
    </section>
  );
}

/* ---------- Best of Coca-Cola at Christmas ---------- */
function Tradition() {
  const [i, setI] = useState(0);
  const tabs = useRef(null);
  const t = TIMELINE[i];
  const last = TIMELINE.length - 1;
  const pick = (n) => {
    const k = (n + TIMELINE.length) % TIMELINE.length;
    setI(k);
    tabs.current?.querySelector(`[data-i="${k}"]`)?.focus({ preventScroll: true });
  };
  const onKey = (e) => {
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? i + 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? i - 1 : null;
    if (next === null) return;
    e.preventDefault();
    pick(next);
  };
  return (
    <section className="xmsec xmsec--pine" aria-labelledby="xm-hist">
      <Snow n={26} seed={23} />
      <div className="xmwrap">
        <p className="xmeyebrow xmeyebrow--gold" data-reveal>
          Una tradición que se comparte
        </p>
        <h2 id="xm-hist" className="xmh2" data-reveal>
          Lo mejor de Coca‑Cola en Navidad
        </h2>

        <div className="xmbest" data-reveal>
          <div className="xmbest__tabs" role="tablist" aria-label="Momentos de Coca‑Cola en Navidad" aria-orientation="vertical" ref={tabs} onKeyDown={onKey}>
            {TIMELINE.map((x, n) => (
              <button key={x.year} type="button" role="tab" id={`xmt-${n}`} data-i={n} aria-selected={i === n} aria-controls="xm-stage" tabIndex={i === n ? 0 : -1} style={{ "--tone": x.tone }} onClick={() => setI(n)}>
                <i aria-hidden="true" />
                <b>{x.year}</b>
                <span>{x.tab}</span>
              </button>
            ))}
          </div>

          <article id="xm-stage" role="tabpanel" aria-labelledby={`xmt-${i}`} className="xmstage" style={{ "--tone": t.tone }}>
            <div className="xmstage__art" key={`a${i}`}>
              <span className="xmstage__year" aria-hidden="true">
                {t.year}
              </span>
              <XmArt name={t.art} />
              <Snow n={10} seed={i + 3} />
            </div>
            <div className="xmstage__tx" key={`t${i}`}>
              <p className="xmstage__n">
                {String(i + 1).padStart(2, "0")} / {String(TIMELINE.length).padStart(2, "0")}
              </p>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
              <div className="xmstage__nav">
                <button type="button" onClick={() => pick(i - 1)} aria-label="Momento anterior" disabled={i === 0}>
                  <Arrow />
                </button>
                <button type="button" onClick={() => pick(i + 1)} aria-label="Momento siguiente" disabled={i === last}>
                  <Arrow />
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ---------- Promos ---------- */
function daysLeft() {
  const ms = new Date(PROMO_VASOS.ends).getTime() - Date.now();
  return Math.ceil(ms / 864e5);
}

function Promos() {
  const [zone, setZone] = useState("interior");
  const z = PROMO_VASOS.zones.find((x) => x.id === zone);
  const left = daysLeft();
  const tabs = useRef(null);
  const onKey = (e) => {
    const ids = PROMO_VASOS.zones.map((x) => x.id);
    const i = ids.indexOf(zone);
    const n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
    if (n === null) return;
    e.preventDefault();
    const id = ids[(n + ids.length) % ids.length];
    setZone(id);
    tabs.current?.querySelector(`[data-id="${id}"]`)?.focus();
  };
  return (
    <section id="promos" className="xmsec" aria-labelledby="xm-promos">
      <div className="xmwrap">
        <p className="xmeyebrow" data-reveal>
          Para estas fiestas
        </p>
        <h2 id="xm-promos" className="xmh2" data-reveal>
          Promos
        </h2>

        <article className="xmvasos" data-reveal>
          <div className="xmvasos__img">
            <span className="xmvasos__bow" aria-hidden="true" />
            <img src={asset("promo-vasos.jpg")} alt="Dos vasos de aluminio Coca‑Cola, uno rojo y otro plateado, junto a un moño blanco" loading="lazy" />
          </div>
          <div className="xmvasos__tx">
            <p className="xmbadge">{left > 0 ? `Quedan ${left} ${left === 1 ? "día" : "días"}` : "Finalizada"}</p>
            <h3>Promo Vasos</h3>
            <p className="xmvasos__lead">Coleccionalos y disfrutá las fiestas. ¡Cambian de color con el frío! Buscalos en tu comercio adherido más cercano.</p>
            <div className="xmzones" role="tablist" aria-label="Zona de la promoción" ref={tabs} onKeyDown={onKey}>
              {PROMO_VASOS.zones.map((x) => (
                <button key={x.id} type="button" role="tab" data-id={x.id} id={`z-${x.id}`} aria-selected={zone === x.id} aria-controls="z-panel" tabIndex={zone === x.id ? 0 : -1} onClick={() => setZone(x.id)}>
                  {x.label}
                </button>
              ))}
            </div>
            <div id="z-panel" role="tabpanel" aria-labelledby={`z-${zone}`} key={zone} className="xmzone">
              <p className="xmzone__note">{z.note}</p>
              <ul>
                {z.options.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
            <p className="xmvasos__legal">{PROMO_VASOS.legal}</p>
            <a className="btn btn--red" href={`${SITE}/offerings/navidad/promo-vasos`}>
              Ver bases y condiciones
              <Arrow />
            </a>
          </div>
        </article>

        <article className="xmregalo" data-reveal>
          <div className="xmregalo__head">
            <div>
              <h3>El Regalo Más Esperado</h3>
              <p>¡La promoción llegó a su fin! Pero todavía podés acceder a tus premios y conocer a los ganadores de los últimos sorteos.</p>
            </div>
            <span className="xmstamp">Finalizada el 27/12</span>
          </div>
          <ol className="xmsteps" aria-label="Así funcionaba la promoción">
            {REGALO.steps.map((s, i) => (
              <li key={s}>
                <b aria-hidden="true">{i + 1}</b>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <div className="xmregalo__foot">
            <ul className="xmprizes">
              {REGALO.prizes.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <a className="btn btn--outline-w" href="https://elregalomasesperado.coca-cola.com">
              Conocé a los ganadores
              <Arrow />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

/* ---------- Share card ---------- */
function CardMaker() {
  const [to, setTo] = useState("");
  const [from, setFrom] = useState("");
  const [msg, setMsg] = useState(CARD_MESSAGES[0]);
  const [custom, setCustom] = useState("");
  const [theme, setTheme] = useState("rojo");
  const [status, setStatus] = useState("");
  const t = CARD_THEMES.find((x) => x.id === theme);
  const text = (custom.trim() || msg).slice(0, 90);
  const who = to.trim() || "toda la familia";
  const share = `Para ${who}: ${text}${from.trim() ? ` — ${from.trim()}` : ""}\nBrindemos juntos esta Navidad con Coca‑Cola.`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(share);
      setStatus("Mensaje copiado. Pegalo donde quieras.");
    } catch {
      setStatus("No pudimos copiarlo. Seleccioná el texto de la tarjeta y copialo a mano.");
    }
  };
  const native = typeof navigator !== "undefined" && typeof navigator.share === "function";
  const systemShare = () => navigator.share({ title: "Una tarjeta para estas fiestas", text: share }).catch(() => {});

  return (
    <section id="tarjeta" className="xmsec xmsec--red" aria-labelledby="xm-card">
      <Snow n={30} seed={41} />
      <div className="xmwrap xmcardmk">
        <div className="xmcardmk__form">
          <p className="xmeyebrow xmeyebrow--gold" data-reveal>
            Compartir es el regalo
          </p>
          <h2 id="xm-card" className="xmh2" data-reveal>
            Armá tu tarjeta para las fiestas
          </h2>
          <p className="xmlead xmlead--light" data-reveal>
            Escribí un nombre, elegí un mensaje y mandáselo a quien quieras compartir la mesa.
          </p>

          <div className="xmfield" data-reveal>
            <label htmlFor="xm-to">Para</label>
            <input id="xm-to" type="text" maxLength={24} placeholder="Abuela, Lucía, toda la familia…" value={to} onChange={(e) => setTo(e.target.value)} autoComplete="off" />
          </div>
          <div className="xmfield" data-reveal>
            <label htmlFor="xm-from">De</label>
            <input id="xm-from" type="text" maxLength={24} placeholder="Tu nombre (opcional)" value={from} onChange={(e) => setFrom(e.target.value)} autoComplete="off" />
          </div>

          <fieldset className="xmchoice" data-reveal>
            <legend>Mensaje</legend>
            {CARD_MESSAGES.map((m) => (
              <label key={m} className={!custom.trim() && msg === m ? "is-on" : ""}>
                <input type="radio" name="xm-msg" checked={msg === m} onChange={() => { setMsg(m); setCustom(""); }} />
                {m}
              </label>
            ))}
            <div className="xmfield xmfield--inline">
              <label htmlFor="xm-own">O escribí el tuyo</label>
              <input id="xm-own" type="text" maxLength={90} placeholder="Hasta 90 letras" value={custom} onChange={(e) => setCustom(e.target.value)} autoComplete="off" />
            </div>
          </fieldset>

          <fieldset className="xmchoice xmchoice--themes" data-reveal>
            <legend>Estilo</legend>
            {CARD_THEMES.map((x) => (
              <label key={x.id} className={theme === x.id ? "is-on" : ""} style={{ "--sw": x.bg }}>
                <input type="radio" name="xm-theme" checked={theme === x.id} onChange={() => setTheme(x.id)} />
                <i aria-hidden="true" />
                {x.label}
              </label>
            ))}
          </fieldset>

          <div className="xmshare" data-reveal>
            <a className="btn btn--white" href={`https://wa.me/?text=${encodeURIComponent(share)}`} target="_blank" rel="noopener noreferrer">
              Mandar por WhatsApp
              <Arrow />
            </a>
            <button type="button" className="btn btn--line" onClick={copy}>
              Copiar mensaje
            </button>
            {native && (
              <button type="button" className="btn btn--line" onClick={systemShare}>
                Compartir…
              </button>
            )}
          </div>
          <p className="xmstatus" role="status">
            {status}
          </p>
        </div>

        <div className="xmcardmk__prev" data-reveal>
          <figure className="xmcard" style={{ "--cbg": t.bg, "--cink": t.ink, "--cacc": t.accent }} aria-label="Vista previa de la tarjeta">
            <Snow n={18} seed={5} />
            <span className="xmcard__logo wm" role="img" aria-label="Coca-Cola" style={{ "--m": `url(${logoUrl()})` }} />
            <div className="xmcard__tree" aria-hidden="true">
              <i />
              <i />
              <i />
              <span />
            </div>
            <figcaption>
              <small>Para</small>
              <strong>{who}</strong>
              <p>{text}</p>
              {from.trim() && <em>Con cariño, {from.trim()}</em>}
            </figcaption>
            <span className="xmcard__hash" aria-hidden="true">
              Brindemos juntos
            </span>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="xmsec xmsec--cream xmclose" aria-labelledby="xm-close">
      <div className="xmwrap">
        <h2 id="xm-close" className="xmh2 xmh2--big" data-reveal>
          Brindá con los tuyos.
        </h2>
        <p className="xmlead" data-reveal>
          Conseguí lo que necesitás para la mesa desde la tienda online o en tu comercio más cercano.
        </p>
        <div className="xmclose__cta" data-reveal>
          <a className="btn btn--red" href={SHOP}>
            Tienda online
            <Arrow />
          </a>
          <a className="btn btn--ink-line" href={`${SITE}/offerings/links-a-tiendas`}>
            Dónde comprar
          </a>
          <Link className="btn btn--ink-line" to="/brands/coca-cola">
            Conocé Coca‑Cola
          </Link>
        </div>
        <p className="xmsrc">
          Rediseño no oficial, solo como ejercicio de diseño. <a href={OFFICIAL_NAVIDAD}>Ver la página oficial de Navidad</a>.
        </p>
      </div>
    </section>
  );
}

export default function Navidad() {
  // Links from other pages (e.g. the home promo card) can ask to land on a section: state={{ scroll: "promos" }}.
  const { state } = useLocation();
  useEffect(() => {
    if (!state?.scroll) return undefined;
    const t = setTimeout(() => document.getElementById(state.scroll)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" }), 450);
    return () => clearTimeout(t);
  }, [state]);
  return (
    <>
      <Hero />
      <Marquee />
      <Mesa />
      <Tradition />
      <Promos />
      <CardMaker />
      <Closing />
    </>
  );
}
