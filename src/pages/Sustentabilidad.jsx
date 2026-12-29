import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import { Crumbs } from "../components/PageHero.jsx";
import { asset } from "../data/products.js";
import { reduced } from "../hooks/useReveal.js";
import { MARQUEE, NEXT, OFFICIAL, PILLARS, SCOPE_NOTE } from "../data/sustentabilidad.js";

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22">
    <path d="M5 12h13m-5-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const scrollToId = (id) => document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });

/** true once the element has entered the viewport (always true when motion is reduced or there is no observer). */
function useInView(threshold = 0.35) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (reduced() || !("IntersectionObserver" in window)) {
      setOn(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, on];
}

/* ---------- Own pictograms ---------- */
function DropIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="suico suico--drop">
      <path className="suico__drop" d="M32 6C32 6 12 28 12 41a20 20 0 0 0 40 0C52 28 32 6 32 6Z" fill="currentColor" />
      <path d="M22 42a10 10 0 0 0 9 9" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" opacity=".85" />
      <circle className="suico__ripple" cx="32" cy="57" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
const polar = (deg, r) => [32 + r * Math.cos((deg * Math.PI) / 180), 32 + r * Math.sin((deg * Math.PI) / 180)].map((n) => n.toFixed(2));
function CycleIcon() {
  const arrows = [0, 120, 240].map((k) => {
    const a0 = -80 + k;
    const a1 = a0 + 78;
    const [x0, y0] = polar(a0, 22);
    const [x1, y1] = polar(a1, 22);
    const [tx, ty] = polar(a1 + 22, 22);
    const [ox, oy] = polar(a1, 30);
    const [ix, iy] = polar(a1, 14);
    return { arc: `M${x0} ${y0}A22 22 0 0 1 ${x1} ${y1}`, head: `M${tx} ${ty}L${ox} ${oy}L${ix} ${iy}Z` };
  });
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="suico suico--cycle">
      <g className="suico__spin">
        {arrows.map((x, i) => (
          <g key={i}>
            <path d={x.arc} fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
            <path d={x.head} fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </g>
        ))}
      </g>
      <path d="M28 21h8v4l2 4v17a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3V29l2-4Z" fill="#e60000" />
    </svg>
  );
}
function LeafIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="suico suico--leaf">
      <path className="suico__leaf" d="M12 50C8 26 24 10 54 10c0 28-14 44-34 40" fill="currentColor" />
      <path d="M14 52C26 38 36 28 48 18" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" opacity=".85" />
      <path d="M30 34c0-6 2-10 6-14M24 41c-4-1-7-4-9-8" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}
const ICONS = { agua: DropIcon, envases: CycleIcon, emisiones: LeafIcon };

/* ---------- Animated counters ---------- */
const fmt = (n, dec) => n.toFixed(dec).replace(".", ",");

function Stat({ s }) {
  const dec = s.decimals || 0;
  const final = s.parts.map((x) => (s.plain ? String(x) : fmt(x, dec))).join("–");
  return (
    <li className="sustat">
      <div className="sustat__n">
        <span className="sr-only">
          {s.prefix || ""}
          {final}
          {s.suffix || ""}
        </span>
        <span aria-hidden="true">
          {s.prefix || ""}
          {final}
          {s.suffix || ""}
        </span>
      </div>
      <div className="sustat__t">
        <b>{s.tag}</b>
        <p>{s.label}</p>
      </div>
    </li>
  );
}

/* ---------- Honest visualisations ---------- */
const DROP = "M100 12C100 12 28 96 28 166a72 72 0 0 0 144 0C172 96 100 12 100 12Z";

function WaterViz() {
  const [ref, on] = useInView(0.4);
  const cid = useId();
  return (
    <figure className={`suviz suviz--water${on ? " in" : ""}`} ref={ref}>
      <svg viewBox="0 0 200 250" role="img" aria-label="Una gota que se llena hasta el 100 %: la meta de reposición para 2035">
        <defs>
          <clipPath id={cid}>
            <path d={DROP} />
          </clipPath>
        </defs>
        <path d={DROP} fill="rgba(255,255,255,.08)" />
        <g clipPath={`url(#${cid})`}>
          <g className="suviz__level">
            <g className="suviz__wave suviz__wave--b">
              <path d="M-100 26q25 -10 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0V280H-100Z" fill="#8fe3d8" opacity=".55" />
            </g>
            <g className="suviz__wave">
              <path d="M-100 30q25 -10 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0V280H-100Z" fill="#1fb5a3" />
            </g>
          </g>
          <circle className="suviz__bub" cx="70" cy="200" r="5" fill="#fff" opacity=".5" />
          <circle className="suviz__bub suviz__bub--2" cx="120" cy="215" r="3.500" fill="#fff" opacity=".5" />
          <circle className="suviz__bub suviz__bub--3" cx="96" cy="225" r="4.500" fill="#fff" opacity=".5" />
        </g>
        <path d={DROP} fill="none" stroke="#fff" strokeWidth="4" />
        <text x="100" y="150" textAnchor="middle" className="suviz__big">
          100 %
        </text>
        <text x="100" y="176" textAnchor="middle" className="suviz__small">
          de reposición
        </text>
      </svg>
      <figcaption>
        <b>Meta 2035:</b> reponer el 100 % del agua usada en cada ubicación de alto riesgo. Es un objetivo, no un avance actual.
      </figcaption>
    </figure>
  );
}

function Ring({ lo, hi, big, label }) {
  return (
    <div className="suring" style={{ "--lo": lo, "--hi": hi }}>
      <svg viewBox="0 0 140 140" aria-hidden="true">
        <circle cx="70" cy="70" r="56" className="suring__track" pathLength="100" />
        <circle cx="70" cy="70" r="56" className="suring__hi" pathLength="100" />
        <circle cx="70" cy="70" r="56" className="suring__lo" pathLength="100" />
        <text x="70" y="76" textAnchor="middle" className="suring__big">
          {big}
        </text>
      </svg>
      <p>{label}</p>
    </div>
  );
}

function RingsViz() {
  const [ref, on] = useInView(0.4);
  return (
    <figure className={`suviz suviz--rings${on ? " in" : ""}`} ref={ref}>
      <div className="suviz__rings" role="img" aria-label="Dos anillos con las metas 2035: entre 35 y 40 por ciento de material reciclado, y entre 70 y 75 por ciento de recolección">
        <Ring lo={35} hi={40} big="35–40 %" label="Material reciclado en envases primarios" />
        <Ring lo={70} hi={75} big="70–75 %" label="Recolección de botellas y latas" />
      </div>
      <figcaption>
        <b>Metas para 2035:</b> el tramo claro del anillo es el rango objetivo. Son metas globales, no el avance de hoy.
      </figcaption>
    </figure>
  );
}

function TrajectoryViz() {
  const [ref, on] = useInView(0.4);
  return (
    <figure className={`suviz suviz--traj${on ? " in" : ""}`} ref={ref}>
      <svg viewBox="0 0 360 218" role="img" aria-label="Esquema de una trayectoria descendente de emisiones entre la línea base de 2019 y la meta de 1,5 grados para 2035">
        <line x1="24" y1="186" x2="340" y2="186" stroke="rgba(255,255,255,.35)" strokeWidth="2" />
        <line x1="38" y1="58" x2="330" y2="58" stroke="rgba(255,255,255,.35)" strokeWidth="2" strokeDasharray="4 7" />
        <path d="M38 58C120 60 190 84 250 122S 310 150 330 152V186H38Z" className="suviz__area" />
        <path d="M38 58C120 60 190 84 250 122S 310 150 330 152" className="suviz__line" pathLength="100" />
        <g className="suviz__pt suviz__pt--a">
          <circle cx="38" cy="58" r="9" fill="#fff" />
          <circle cx="38" cy="58" r="4.500" fill="#067a38" />
        </g>
        <g className="suviz__pt suviz__pt--b">
          <circle cx="330" cy="152" r="11" fill="#f5a623" />
          <circle cx="330" cy="152" r="4.500" fill="#fff" />
        </g>
        <text x="38" y="208" className="suviz__axis">
          2019
        </text>
        <text x="330" y="208" textAnchor="end" className="suviz__axis">
          2035
        </text>
        <text x="52" y="40" className="suviz__lab">
          Línea base
        </text>
        <text x="316" y="176" textAnchor="end" className="suviz__lab suviz__lab--gold">
          Meta: 1,5 °C
        </text>
      </svg>
      <figcaption>
        <b>Esquema ilustrativo:</b> muestra el sentido de la trayectoria entre la línea base de 2019 y la meta de 2035, sin valores intermedios.
      </figcaption>
    </figure>
  );
}
const VIZ = { agua: WaterViz, envases: RingsViz, emisiones: TrajectoryViz };

/* ---------- Accessible accordion ---------- */
function Accordion({ items, pid }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="suacc">
      {items.map((b, i) => {
        const isOpen = open === i;
        return (
          <div key={b.title} className={`suacc__it${isOpen ? " is-open" : ""}`}>
            <h4>
              <button type="button" id={`${pid}-h${i}`} aria-expanded={isOpen} aria-controls={`${pid}-p${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                <span>{b.title}</span>
                <i aria-hidden="true" />
              </button>
            </h4>
            <div className="suacc__p" id={`${pid}-p${i}`} role="region" aria-labelledby={`${pid}-h${i}`}>
              <div>
                <p>{b.text}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Hero ---------- */
function Hero({ onPick }) {
  const word = "Sustentabilidad";
  return (
    <section className="suhero" aria-labelledby="su-title">
      <picture className="suhero__pic">
        <source media="(max-width: 760px)" srcSet={asset("su-hero-m.webp")} />
        <img src={asset("su-hero.webp")} alt="Collage de cuatro escenas: una recicladora clasifica botellas plásticas, unas manos se lavan bajo una canilla, un agricultor trabaja entre cultivos y un fruto de castaña de cajú cuelga de una rama" fetchpriority="high" />
      </picture>
      <div className="suhero__shade" aria-hidden="true" />
      <Header />
      {[
        ["22px", "8%", "11s", "-3s", "20px"],
        ["34px", "56%", "14s", "-8s", "-30px"],
        ["14px", "34%", "9s", "-1s", "10px"],
        ["26px", "90%", "12s", "-5s", "-16px"],
      ].map(([s, l, d, dl, dx], i) => (
        <span key={i} className="bub" aria-hidden="true" data-soft style={{ "--s": s, "--l": l, "--d": d, "--dl": dl, "--dx": dx }} />
      ))}
      <div className="suhero__in">
        <Crumbs items={[{ label: "Coca‑Cola AR", to: "/" }, { label: "Sustentabilidad" }]} />
        <h1 id="su-title" className="suhero__title" aria-label={word}>
          {word.split("").map((c, i) => (
            <span key={i} aria-hidden="true" style={{ "--w": i }}>
              {c}
            </span>
          ))}
        </h1>
        <p className="suhero__lead">{OFFICIAL.lead}</p>
        <p className="suhero__text">{OFFICIAL.text}</p>
        <div className="suhero__cta" role="group" aria-label="Ir a cada pilar">
          {PILLARS.map((p) => (
            <button key={p.id} type="button" className="sujump" style={{ "--tone": p.tone }} onClick={() => onPick(p.id)}>
              <i aria-hidden="true" />
              {p.name}
              <Arrow />
            </button>
          ))}
        </div>
      </div>
      <svg className="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90V44C240 4 480 84 720 54S1200 4 1440 44V90Z" fill="#fff6e5" />
      </svg>
    </section>
  );
}

function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="sumq" aria-hidden="true">
      <div className="sumq__t">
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

/* ---------- Pillars ---------- */
function Panel({ p }) {
  const Viz = VIZ[p.id];
  return (
    <article id="su-panel" role="tabpanel" aria-labelledby={`sutab-${p.id}`} tabIndex={0} className="supanel" style={{ "--tone": p.tone, "--deep": p.deep, "--soft": p.soft, "--on": p.on || "#06281a" }}>
      <div className="supanel__top">
        <figure className="supanel__media">
          <span className="supanel__blob" aria-hidden="true" />
          <img src={asset(p.photo)} alt={p.photoAlt} loading="lazy" />
          <img className="supanel__pic" src={asset(p.pictogram)} alt="" width="112" height="112" loading="lazy" />
        </figure>
        <div className="supanel__main">
          <p className="supanel__kicker">{p.kicker}</p>
          <h3>{p.headline}</h3>
          <p className="supanel__scope">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" fill="none" stroke="currentColor" strokeWidth="1.600" />
            </svg>
            {SCOPE_NOTE}
          </p>
          <ul className="sustats">
            {p.stats.map((s) => (
              <Stat key={s.label} s={s} />
            ))}
          </ul>
        </div>
      </div>
      <div className="supanel__bottom">
        <Viz />
        <div className="supanel__words">
          <h4 className="supanel__h">Lo que dice el compromiso</h4>
          <Accordion items={p.blocks} pid={`su-${p.id}`} />
          <div className="supanel__notes">
            {p.notes.map((n) => (
              <p key={n}>{n}</p>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function Pillars({ pillar, setPillar }) {
  const tabs = useRef(null);
  const ids = PILLARS.map((p) => p.id);
  const cur = PILLARS.find((p) => p.id === pillar);
  const pick = (id) => {
    setPillar(id);
    tabs.current?.querySelector(`[data-id="${id}"]`)?.focus({ preventScroll: true });
  };
  const onKey = (e) => {
    const i = ids.indexOf(pillar);
    let n = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = i + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = i - 1;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = ids.length - 1;
    if (n === null) return;
    e.preventDefault();
    pick(ids[(n + ids.length) % ids.length]);
  };
  return (
    <section id="pilares" className="susec" aria-labelledby="su-pil">
      <span className="susec__leaf susec__leaf--a" aria-hidden="true">
        <LeafIcon />
      </span>
      <span className="susec__leaf susec__leaf--b" aria-hidden="true">
        <DropIcon />
      </span>
      <div className="suwrap">
        <p className="sueyebrow" data-reveal>
          Agua, envases y emisiones
        </p>
        <h2 id="su-pil" className="suh2" data-reveal>
          Tres frentes, una misma meta
        </h2>
        <p className="sulead" data-reveal>
          Elegí un pilar y mirá qué nos propusimos para 2035.
        </p>

        <div className="sutabs" role="tablist" aria-label="Pilares de sustentabilidad" ref={tabs} onKeyDown={onKey} data-reveal>
          {PILLARS.map((p) => {
            const Ico = ICONS[p.id];
            const sel = p.id === pillar;
            return (
              <button key={p.id} type="button" role="tab" id={`sutab-${p.id}`} data-id={p.id} aria-selected={sel} aria-controls="su-panel" tabIndex={sel ? 0 : -1} style={{ "--tone": p.tone, "--deep": p.deep, "--soft": p.soft }} onClick={() => setPillar(p.id)}>
                <span className="sutab__ic">
                  <Ico />
                </span>
                <b>{p.name}</b>
              </button>
            );
          })}
        </div>

        <div className="supanel__wrap" key={cur.id}>
          <Panel p={cur} />
        </div>
      </div>
    </section>
  );
}

/* ---------- Purpose band ---------- */
function Band() {
  return (
    <section className="suband" aria-labelledby="su-band">
      <span className="suband__leaf suband__leaf--a" aria-hidden="true">
        <LeafIcon />
      </span>
      <span className="suband__leaf suband__leaf--b" aria-hidden="true">
        <DropIcon />
      </span>
      <span className="suband__leaf suband__leaf--c" aria-hidden="true">
        <LeafIcon />
      </span>
      <div className="suwrap suband__in">
        <div>
          <p className="sueyebrow sueyebrow--light" data-reveal>
            Nuestro propósito
          </p>
          <h2 id="su-band" className="suh2" data-reveal>
            Hacemos crecer el negocio y cuidamos el planeta
          </h2>
          <p className="suband__p" data-reveal>
            Estamos guiados por nuestro propósito de <mark>{OFFICIAL.purpose}</mark>.
          </p>
        </div>
        <figure className="suband__fig" data-reveal>
          <span className="suband__ring" aria-hidden="true" />
          <img src={asset("su-caju.webp")} alt="Un fruto de castaña de cajú cuelga de una rama entre hojas verdes" loading="lazy" />
        </figure>
      </div>
    </section>
  );
}

/* ---------- Continue ---------- */
function NextArt({ id }) {
  if (id === "aliados")
    return (
      <svg viewBox="0 0 200 160" aria-hidden="true">
        {[26, 46, 66].map((r, i) => (
          <circle key={r} className="sunext__rip" style={{ "--i": i }} cx="100" cy="92" r={r} fill="none" stroke="#fff" strokeWidth="3" />
        ))}
        <path d="M100 38C100 38 76 66 76 84a24 24 0 0 0 48 0C124 66 100 38 100 38Z" fill="#fff" />
        <path d="M89 86a11 11 0 0 0 10 10" fill="none" stroke="#1fb5a3" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  return (
    <svg viewBox="0 0 200 160" aria-hidden="true">
      {[
        [60, "#fff"],
        [100, "#ffe08a"],
        [140, "#fff"],
      ].map(([x, c], i) => (
        <g key={x} className="sunext__per" style={{ "--i": i }}>
          <circle cx={x} cy={i === 1 ? 64 : 76} r="16" fill={c} />
          <path d={`M${x - 24} ${i === 1 ? 130 : 142}a24 24 0 0 1 48 0Z`} fill={c} />
        </g>
      ))}
    </svg>
  );
}

function Next() {
  return (
    <section className="sunextsec" aria-labelledby="su-next">
      <div className="suwrap">
        <p className="sueyebrow" data-reveal>
          Seguí explorando
        </p>
        <h2 id="su-next" className="suh2" data-reveal>
          Más sobre lo que hacemos
        </h2>
        <ul className="sunexts">
          {NEXT.map((n) => (
            <li key={n.id} data-reveal>
              <Link className={`sunext sunext--${n.id}`} to={n.to}>
                <span className="sunext__art">
                  <NextArt id={n.id} />
                </span>
                <span className="sunext__tx">
                  <small>{n.kicker}</small>
                  <b>{n.title}</b>
                  <span>{n.text}</span>
                  <em>
                    {n.cta}
                    <Arrow />
                  </em>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Sustentabilidad() {
  const [pillar, setPillar] = useState(PILLARS[0].id);
  const onPick = (id) => {
    setPillar(id);
    scrollToId("pilares");
  };
  return (
    <div className="su">
      <Hero onPick={onPick} />
      <Marquee />
      <Pillars pillar={pillar} setPillar={setPillar} />
      <Band />
      <Next />
    </div>
  );
}
