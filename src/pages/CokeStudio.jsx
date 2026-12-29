import { useCallback, useEffect, useRef, useState } from "react";
import Header from "../components/Header.jsx";
import { Crumbs } from "../components/PageHero.jsx";
import CokeStudioBeat from "../components/CokeStudioBeat.jsx";
import CokeStudioVideo from "../components/CokeStudioVideo.jsx";
import { asset, SHOP } from "../data/products.js";
import { reduced } from "../hooks/useReveal.js";
import { BACKSTORY, CAMPAIGN, CS_URL, EXPERIENCES, HERO, LIST, MAGIC, MARQUEE, PROMOS, ROSTER, SUBNAV } from "../data/cokestudio.js";

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22">
    <path d="M5 12h13m-5-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const PlayIcon = ({ size = 34 }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" width={size} height={size}>
    <path d="M8 5.500v13a1 1 0 0 0 1.500.86l10.500-6.500a1 1 0 0 0 0-1.720L9.500 4.640A1 1 0 0 0 8 5.500Z" fill="currentColor" />
  </svg>
);
const NewTab = () => <span className="cs-sr"> (se abre en una pestaña nueva)</span>;

const scrollToId = (id) => document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });

/** Mouse-driven tilt + glare for cards (skipped for touch and reduced motion). */
function useTilt() {
  const move = useCallback((e) => {
    if (reduced() || e.pointerType === "touch") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${((0.5 - y) * 8).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((x - 0.5) * 8).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(x * 100).toFixed(0)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(0)}%`);
  }, []);
  const leave = useCallback((e) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  }, []);
  return { onPointerMove: move, onPointerLeave: leave };
}

/* ---------- Hero ---------- */
const EQ = Array.from({ length: 28 }, (_, i) => ({
  d: (0.7 + ((i * 37) % 11) / 10).toFixed(2),
  l: -(((i * 53) % 17) / 10).toFixed(1),
  h: 22 + ((i * 29) % 56),
}));

function Hero() {
  return (
    <section className="cshero csdark" aria-labelledby="cs-title">
      <div className="cshero__spots" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <Header />
      <div className="cshero__eq" aria-hidden="true">
        {EQ.map((b, i) => (
          <i key={i} style={{ "--d": `${b.d}s`, "--l": `${b.l}s`, "--h": `${b.h}%` }} />
        ))}
      </div>
      <div className="cshero__in">
        <div className="cshero__tx">
          <Crumbs items={[{ label: "Coca‑Cola AR", to: "/" }, { label: "Coke Studio" }]} />
          <p className="cshero__kicker">{HERO.kicker}</p>
          <h1 id="cs-title" className="cshero__title">
            {["Coke", "Studio"].map((w, wi) => (
              <span key={w} className="cshero__w">
                {[...w].map((c, i) => (
                  <span key={i} className="cshero__c" style={{ "--k": wi * 4 + i }}>
                    {c}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <nav className="cschips" aria-label="Secciones de la página">
            {SUBNAV.map((s) => (
              <button key={s.id} type="button" className="cschip" onClick={() => scrollToId(s.id)}>
                {s.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="cshero__pic">
          <span className="cshero__halo" aria-hidden="true" />
          <img src={asset("cs-hero.jpg")} alt={HERO.alt} fetchpriority="high" />
          <span className="cshero__badge" aria-hidden="true">
            <i />
          </span>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="csmq" aria-hidden="true">
      <div className="csmq__t">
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

/* ---------- Campaign card ---------- */
function Campaign() {
  return (
    <section className="cscamp csdark" aria-labelledby="cs-camp-h">
      <div className="cswrap cscamp__in">
        <div className="cscamp__pic" data-reveal>
          <img src={asset("cs-campaign.jpg")} alt={CAMPAIGN.alt} loading="lazy" />
          <span className="cscamp__tape" aria-hidden="true">
            Lollapalooza 2026
          </span>
        </div>
        <div className="cscamp__tx">
          <p className="cseyebrow" data-reveal>
            Coke Studio
          </p>
          <h2 id="cs-camp-h" className="csh2" data-reveal>
            {CAMPAIGN.title}
          </h2>
          <p className="cscamp__strong" data-reveal>
            {CAMPAIGN.strong}
          </p>
          <p className="cslead" data-reveal>
            {CAMPAIGN.body}
          </p>
          <ul className="csfacts" data-reveal>
            {CAMPAIGN.facts.map(([a, b]) => (
              <li key={a}>
                <b>{a}</b>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <ol className="csline" data-reveal aria-label="Historia de Coke Studio">
            {BACKSTORY.map(([y, t]) => (
              <li key={y}>
                <b>{y}</b>
                <span>{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- Promos carousel ---------- */
function PromoCard({ p }) {
  const tilt = useTilt();
  return (
    <li className="cspromo" {...tilt}>
      <a href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`${p.title}. ${p.cta} (se abre en una pestaña nueva)`}>
        <span className="cspromo__img">
          <img src={asset(p.img)} alt={p.alt} loading="lazy" />
          <span className="cspromo__glare" aria-hidden="true" />
        </span>
        <span className="cspromo__tx">
          <b>{p.title}</b>
          <span>{p.text}</span>
          <em>
            {p.cta}
            <Arrow />
          </em>
        </span>
      </a>
    </li>
  );
}

function Promos() {
  const track = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const start = el.scrollLeft <= 4;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    setEdge((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
  }, []);
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const go = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const w = card ? card.getBoundingClientRect().width + 22 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * w, behavior: reduced() ? "auto" : "smooth" });
  };

  return (
    <section className="cspromos" id="promos" aria-labelledby="cs-promos-h">
      <div className="cswrap">
        <div className="cshead">
          <div>
            <p className="cseyebrow" data-reveal>
              Regalos para fans
            </p>
            <h2 id="cs-promos-h" className="csh2" data-reveal>
              Más de Coke Studio
            </h2>
          </div>
          <div className="csarrows" data-reveal>
            <button type="button" className="csarrow" onClick={() => go(-1)} disabled={edge.start} aria-label="Promociones anteriores">
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button type="button" className="csarrow" onClick={() => go(1)} disabled={edge.end} aria-label="Promociones siguientes">
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <ul className="cstrack" ref={track} onScroll={measure} data-reveal aria-label="Promociones de Coke Studio">
        {PROMOS.map((p) => (
          <PromoCard key={p.id} p={p} />
        ))}
      </ul>
    </section>
  );
}

/* ---------- Experiences ---------- */
function ExpCard({ e, onVideo }) {
  const btn = useRef(null);
  const inner = (
    <>
      <span className="csexp__img">
        <img src={asset(e.img)} alt={e.alt} loading="lazy" />
        {e.video ? (
          <span className="csexp__play" aria-hidden="true">
            <PlayIcon />
          </span>
        ) : null}
      </span>
      <span className="csexp__tx">
        <b>{e.title}</b>
        <span>{e.text}</span>
        {e.extra ? <span className="csexp__extra">{e.extra}</span> : null}
        <em>
          {e.cta}
          <Arrow />
        </em>
      </span>
    </>
  );
  return (
    <li className="csexp" data-reveal>
      {e.video ? (
        <button type="button" ref={btn} className="csexp__a" onClick={() => onVideo(e.video, btn)} aria-label={`${e.title}. Reproducir video`}>
          {inner}
        </button>
      ) : (
        <a className="csexp__a" href={e.href} target="_blank" rel="noopener noreferrer" aria-label={`${e.title}. ${e.cta} (se abre en una pestaña nueva)`}>
          {inner}
        </a>
      )}
    </li>
  );
}

function Experiences({ onVideo }) {
  return (
    <section className="csexps csdark" id="experiencias" aria-labelledby="cs-exp-h">
      <div className="cswrap">
        <p className="cseyebrow" data-reveal>
          Mirá, jugá, viví
        </p>
        <h2 id="cs-exp-h" className="csh2" data-reveal>
          Experiencias
        </h2>
        <ul className="csexps__list">
          {EXPERIENCES.map((e) => (
            <ExpCard key={e.id} e={e} onVideo={onVideo} />
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Magic moments ---------- */
function Magic({ onVideo }) {
  const btn = useRef(null);
  const cta = useRef(null);
  return (
    <section className="csmagic" aria-labelledby="cs-magic-h">
      <div className="cswrap">
        <div className="csmagic__grid">
          <button type="button" ref={btn} className="csmagic__pic" data-reveal onClick={() => onVideo(MAGIC.video, btn)} aria-label={`${MAGIC.title}. Reproducir video`}>
            <img src={asset(MAGIC.img)} alt={MAGIC.alt} loading="lazy" />
            <span className="csmagic__ring" aria-hidden="true" />
            <span className="csmagic__play" aria-hidden="true">
              <PlayIcon size={44} />
            </span>
          </button>
          <div className="csmagic__tx">
            <p className="cseyebrow" data-reveal>
              {MAGIC.kicker}
            </p>
            <h2 id="cs-magic-h" className="csh2" data-reveal>
              {MAGIC.title}
            </h2>
            <p className="cslead" data-reveal>
              {MAGIC.text}
            </p>
            <div data-reveal>
              <button type="button" className="btn csbtn csbtn--play" onClick={() => onVideo(MAGIC.video, cta)} ref={cta}>
                <PlayIcon size={22} />
                {MAGIC.cta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Beat maker ---------- */
function Beat() {
  return (
    <section className="csbeatsec csdark" id="beat" aria-labelledby="cs-beat-h">
      <div className="cswrap">
        <p className="cseyebrow" data-reveal>
          Jugá un rato
        </p>
        <h2 id="cs-beat-h" className="csh2" data-reveal>
          Armá tu beat
        </h2>
        <p className="cslead" data-reveal>
          Prendé los pasos que quieras en cuatro pistas, tocá Play y ajustá el tempo. Todo suena en tu navegador.
        </p>
        <CokeStudioBeat />
      </div>
    </section>
  );
}

/* ---------- The list ---------- */
function Tile({ t }) {
  return (
    <li className="cstile" data-reveal>
      <a href={ROSTER(t.slug)} target="_blank" rel="noopener noreferrer" aria-label={`${t.name} (se abre en una pestaña nueva)`}>
        <img src={asset(t.img)} alt={t.alt} loading="lazy" />
        <span className="cstile__name">
          {t.name}
          <Arrow />
        </span>
      </a>
    </li>
  );
}

function Lista() {
  const { lineup } = LIST;
  return (
    <section className="cslist" id="lista" aria-labelledby="cs-list-h">
      <div className="cswrap">
        <p className="cseyebrow" data-reveal>
          Lo que viene
        </p>
        <h2 id="cs-list-h" className="csh2" data-reveal>
          {LIST.title}
        </h2>
        <p className="cslead" data-reveal>
          {LIST.text}
        </p>
        <ul className="cstiles">
          {LIST.tiles.map((t) => (
            <Tile key={t.slug} t={t} />
          ))}
        </ul>
        <div className="cslineup csdark" data-reveal>
          <h3 className="cslineup__h">{lineup.title}</h3>
          <dl className="cslineup__days">
            {lineup.days.map(([d, who]) => (
              <div key={d}>
                <dt>{d}</dt>
                <dd>{who}</dd>
              </div>
            ))}
          </dl>
          <a className="btn csbtn csbtn--white" href={lineup.href} target="_blank" rel="noopener noreferrer">
            {lineup.cta}
            <Arrow />
            <NewTab />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Closing ---------- */
function Closing() {
  return (
    <section className="csclose csdark" aria-labelledby="cs-close-h">
      <div className="cshero__eq csclose__eq" aria-hidden="true">
        {EQ.map((b, i) => (
          <i key={i} style={{ "--d": `${b.d}s`, "--l": `${b.l}s`, "--h": `${b.h}%` }} />
        ))}
      </div>
      <div className="cswrap csclose__in">
        <h2 id="cs-close-h" className="csclose__h" data-reveal>
          <span>¡Dale play</span>
          <span>a la alegría!</span>
        </h2>
        <div className="csclose__cta" data-reveal>
          <a className="btn csbtn csbtn--white" href={CS_URL} target="_blank" rel="noopener noreferrer">
            Ver Coke Studio oficial
            <Arrow />
            <NewTab />
          </a>
          <a className="btn btn--line csbtn--ghost" href={SHOP} target="_blank" rel="noopener noreferrer">
            Tienda online
            <NewTab />
          </a>
        </div>
      </div>
    </section>
  );
}

export default function CokeStudio() {
  const [video, setVideo] = useState(null);
  const back = useRef(null);
  const open = useCallback((v, ref) => {
    back.current = ref.current;
    setVideo(v);
  }, []);
  const close = useCallback(() => setVideo(null), []);

  return (
    <div className="cs">
      <Hero />
      <Marquee />
      <Campaign />
      <Promos />
      <Experiences onVideo={open} />
      <Magic onVideo={open} />
      <Beat />
      <Lista />
      <Closing />
      <CokeStudioVideo video={video} onClose={close} returnTo={back} />
    </div>
  );
}
