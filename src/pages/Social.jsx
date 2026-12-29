import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import Header from "../components/Header.jsx";
import { Crumbs } from "../components/PageHero.jsx";
import SocialFigure from "../components/SocialFigure.jsx";
import { reduced } from "../hooks/useReveal.js";
import { AREAS, ARGENTINA, CONTACT_URL, DISCOVER_URL, GESTURES, HERO_CROWD, HERO_IMG, OFFICIAL, PALETTE, REPORTS } from "../data/social.js";

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22">
    <path d="M5 12h13m-5-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const NewTab = () => <span className="so-sr"> (se abre en una pestaña nueva)</span>;

const scrollToId = (id) => document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });

/** Deterministic figure for the n-th gesture (same crowd every time, no layout jitter). */
function makeFigure(n) {
  let s = ((n + 3) * 9301 + 49297) % 233280;
  const r = (m) => {
    s = (s * 9301 + 49297) % 233280;
    return Math.floor((s / 233280) * m);
  };
  return {
    skin: r(PALETTE.skins.length),
    shirt: r(PALETTE.shirts.length),
    hair: r(PALETTE.hairs.length),
    style: PALETTE.styles[r(PALETTE.styles.length)],
    extra: PALETTE.extras[r(PALETTE.extras.length)],
    pants: r(6),
    wave: r(2) === 0,
    h: 0.8 + r(36) / 100,
  };
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section className="sohero" aria-labelledby="so-title">
      <Header />
      {[
        ["22px", "8%", "11s", "-3s", "20px"],
        ["34px", "52%", "14s", "-8s", "-30px"],
        ["14px", "34%", "9s", "-1s", "10px"],
        ["26px", "90%", "12s", "-5s", "-16px"],
      ].map(([s, l, d, dl, dx], i) => (
        <span key={i} className="bub" aria-hidden="true" data-soft style={{ "--s": s, "--l": l, "--d": d, "--dl": dl, "--dx": dx }} />
      ))}
      <span className="soblob soblob--a" aria-hidden="true" />
      <span className="soblob soblob--b" aria-hidden="true" />
      <div className="sohero__in">
        <div className="sohero__tx">
          <Crumbs items={[{ label: "Coca‑Cola AR", to: "/" }, { label: "Social" }]} />
          <p className="sohero__kicker">{OFFICIAL.title}</p>
          <h1 id="so-title" className="sohero__title">
            {OFFICIAL.h1.split(" ").map((w, i) => (
              <span key={i} className="sohero__w">
                <span style={{ "--w": i }}>{w}</span>{" "}
              </span>
            ))}
          </h1>
          <p className="sohero__teaser">{OFFICIAL.teaser}</p>
          <div className="sohero__cta">
            <a className="btn sobtn--white" href={DISCOVER_URL} target="_blank" rel="noopener noreferrer">
              {OFFICIAL.cta}
              <NewTab />
              <Arrow />
            </a>
            <button type="button" className="btn btn--line sobtn--line" onClick={() => scrollToId("gesto")}>
              Sumá tu gesto
            </button>
          </div>
        </div>
        <div className="sosticker">
          <svg className="sosticker__ring" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path id="so-ring" d="M100 100m-86 0a86 86 0 1 1 172 0a86 86 0 1 1 -172 0" />
            </defs>
            <text>
              <textPath href="#so-ring" startOffset="0">
                LA GENTE ES IMPORTANTE ✶ LA GENTE ES IMPORTANTE ✶
              </textPath>
            </text>
          </svg>
          <img src={HERO_IMG.src} alt={HERO_IMG.alt} width="426" height="410" fetchpriority="high" />
        </div>
      </div>
      <div className="socrowd" aria-hidden="true">
        {HERO_CROWD.map((f, i) => (
          <span key={i} className="socrowd__p" style={{ "--i": i, "--h": f.h }}>
            <SocialFigure {...f} pants={i} />
          </span>
        ))}
      </div>
    </section>
  );
}

/* ---------- Intro editorial ---------- */
function Highlighted({ text, words }) {
  const re = new RegExp(`(${words.join("|")})`, "gi");
  return text.split(re).map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="soh" style={{ "--k": Math.floor(i / 2) }}>
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

function Intro() {
  return (
    <section className="sointro" aria-labelledby="so-intro-h">
      <div className="sowrap">
        <h2 id="so-intro-h" className="so-sr">
          {OFFICIAL.title}
        </h2>
        <p className="sointro__p sointro__p--big" data-reveal>
          <Highlighted text={OFFICIAL.intro[0]} words={OFFICIAL.highlights} />
        </p>
        <p className="sointro__p" data-reveal>
          <Highlighted text={OFFICIAL.intro[1]} words={OFFICIAL.highlights} />
        </p>
      </div>
    </section>
  );
}

/* ---------- Sumá tu gesto ---------- */
const MAX_SHOWN = 36;

function Gesture() {
  const [people, setPeople] = useState([]); // {id, g, fig}
  const [total, setTotal] = useState(0);
  const [say, setSay] = useState(null); // {id, text}
  const timer = useRef(0);
  const count = useRef(0); // source of truth, so rapid clicks never reuse an id

  useEffect(() => () => clearTimeout(timer.current), []);

  const add = (g) => {
    const id = ++count.current;
    setTotal(id);
    setPeople((p) => [...p, { id, g, fig: makeFigure(id - 1) }].slice(-MAX_SHOWN));
    setSay({ id, text: g.say, color: g.color });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setSay(null), 2400);
  };
  const reset = () => {
    clearTimeout(timer.current);
    count.current = 0;
    setPeople([]);
    setTotal(0);
    setSay(null);
  };

  return (
    <section id="gesto" className="sogesto" aria-labelledby="so-gesto-h">
      <div className="sowrap">
        <p className="soeyebrow" data-reveal>
          Entre todos
        </p>
        <h2 id="so-gesto-h" className="soh2" data-reveal>
          Sumá tu gesto
        </h2>
        <p className="solead" data-reveal>
          Un pequeño gesto hace una comunidad más grande. Elegí uno y mirá cómo se suma una persona nueva a la multitud.
        </p>
        <div className="sogesto__btns" data-reveal role="group" aria-label="Elegí un gesto">
          {GESTURES.map((g) => (
            <button key={g.id} type="button" className="sogbtn" style={{ "--c": g.color }} onClick={() => add(g)}>
              <i aria-hidden="true" />
              {g.label}
            </button>
          ))}
        </div>
        <div className="sostage" data-reveal>
          {people.length === 0 && <p className="sostage__empty">Tocá un gesto y la multitud empieza a crecer.</p>}
          <ul className="sostage__crowd" aria-hidden="true">
            {people.map(({ id, g, fig }) => (
              <li key={id} className="sostage__p" style={{ "--h": fig.h, "--c": g.color }}>
                {say && say.id === id && (
                  <span className="sobubble" style={{ "--c": say.color }}>
                    {say.text}
                  </span>
                )}
                <SocialFigure {...fig} />
              </li>
            ))}
          </ul>
        </div>
        <div className="sogesto__foot">
          <p className="sogesto__count" aria-live="polite" aria-atomic="true">
            Ya somos <b>{total}</b>
          </p>
          <button type="button" className="sogesto__reset" onClick={reset} disabled={total === 0}>
            Empezar de nuevo
          </button>
          <p className="so-sr" aria-live="polite">
            {say ? say.text : ""}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Áreas sociales: acordeón horizontal ---------- */
function Areas() {
  const [open, setOpen] = useState(0);
  return (
    <section className="soareas" aria-labelledby="so-areas-h">
      <div className="sowrap">
        <h2 id="so-areas-h" className="soh2 soh2--c" data-reveal>
          {OFFICIAL.areasTitle}
        </h2>
        <div className="soac" data-reveal>
          {AREAS.map((a, i) => {
            const on = open === i;
            return (
              <article key={a.id} className={`soac__p${on ? " is-open" : ""}`} style={{ "--c": a.color }}>
                <h3 className="soac__h">
                  <button type="button" className="soac__tab" aria-expanded={on} aria-controls={`so-ac-${a.id}`} onClick={() => setOpen(i)}>
                    <span className="soac__lbl">{a.title}</span>
                  </button>
                </h3>
                <div className="soac__body" id={`so-ac-${a.id}`} role="region" aria-label={a.title} inert={on ? undefined : ""}>
                  <div className="soac__in">
                    <img className="soac__img" src={a.img} alt={a.alt} width="426" height="410" loading="lazy" style={{ objectPosition: a.pos }} />
                    <div className="soac__tx">
                      <p className="soac__t" aria-hidden="true">
                        {a.title}
                      </p>
                      <p className="soac__d">{a.text}</p>
                      <a className="btn sobtn--ink" href={a.href} target="_blank" rel="noopener noreferrer">
                        Más información
                        <NewTab />
                        <Arrow />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- En Argentina ---------- */
function Argentina() {
  const A = ARGENTINA;
  const crowd = useMemo(() => [0, 1, 2, 3, 4, 5].map((n) => makeFigure(n + 40)), []);
  const klass = useMemo(() => [0, 1, 2, 3, 4].map((n) => makeFigure(n + 90)), []);
  const women = useMemo(() => [0, 1, 2, 3, 4].map((n) => ({ ...makeFigure(n + 70), style: ["long", "bun", "curly", "braids", "afro"][n], extra: "none", wave: n % 2 === 0 })), []);
  return (
    <section className="soar" aria-labelledby="so-ar-h">
      <div className="sowrap">
        <p className="soeyebrow" data-reveal>
          Acá, en casa
        </p>
        <h2 id="so-ar-h" className="soh2" data-reveal>
          {A.title}
        </h2>
        <p className="solead" data-reveal>
          {A.lead}
        </p>
        <div className="soar__grid">
          <div className="soar__stat" data-reveal>
            <p className="soar__num">
              <span className="so-statin">
                {A.stat.prefix}
                {A.stat.value.toLocaleString("es-AR")}
              </span>
            </p>
            <p className="soar__lbl">{A.stat.label}</p>
            <p className="soar__note">{A.stat.note}</p>
            <div className="soar__fig" aria-hidden="true">
              {crowd.map((f, i) => (
                <SocialFigure key={i} {...f} style={f.style} />
              ))}
            </div>
          </div>
          <article className="soar__card soar__card--a" data-reveal>
            <h3 className="soar__h">{A.primer.title}</h3>
            <p>{A.primer.text}</p>
            <ul className="soar__facts">
              {A.primer.facts.map((f) => (
                <li key={f.small}>
                  <b>{f.big}</b>
                  <span>{f.small}</span>
                </li>
              ))}
            </ul>
            <ul className="soar__chips">
              {A.primer.topics.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="soar__class" aria-hidden="true">
              {klass.map((f, i) => (
                <SocialFigure key={i} {...f} />
              ))}
            </div>
          </article>
          <article className="soar__card soar__card--b" data-reveal>
            <h3 className="soar__h">{A.cinco.title}</h3>
            <p>{A.cinco.text}</p>
            <p className="soar__big">
              <b>{A.cinco.big}</b>
              <span>{A.cinco.small}</span>
            </p>
            <div className="soar__women" aria-hidden="true">
              {women.map((f, i) => (
                <SocialFigure key={i} {...f} />
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ---------- Informes globales ---------- */
function Reports() {
  return (
    <section className="sorep" aria-labelledby="so-rep-h">
      <div className="sowrap">
        <h2 id="so-rep-h" className="soh2 soh2--c soh2--sm" data-reveal>
          {OFFICIAL.reportsTitle}
        </h2>
        <ul className="sorep__list">
          {REPORTS.map((r, i) => (
            <li key={r.id} className="sorep__card" data-reveal style={{ "--tilt": i ? "1deg" : "-1deg" }}>
              <div className="sorep__img">
                <img src={r.img} alt={r.alt} width="960" height="768" loading="lazy" />
              </div>
              <div className="sorep__tx">
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <a className="btn sobtn--red" href={r.href} target="_blank" rel="noopener noreferrer">
                  {r.cta}
                  <NewTab />
                  <Arrow />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Cierre ---------- */
function Closing() {
  return (
    <section className="soclose" aria-labelledby="so-close-h">
      <div className="soclose__crowd" aria-hidden="true">
        {HERO_CROWD.slice(0, 6).map((f, i) => (
          <span key={i} style={{ "--i": i, "--h": f.h }}>
            <SocialFigure {...f} pants={i + 2} wave />
          </span>
        ))}
      </div>
      <div className="sowrap soclose__in">
        <h2 id="so-close-h" className="soh2 soh2--c" data-reveal>
          {OFFICIAL.questionsTitle}
        </h2>
        <p className="soclose__btn" data-reveal>
          <a className="btn sobtn--white" href={CONTACT_URL} target="_blank" rel="noopener noreferrer">
            {OFFICIAL.questionsCta}
            <NewTab />
            <Arrow />
          </a>
        </p>
      </div>
    </section>
  );
}

export default function Social() {
  return (
    <div className="so">
      <Hero />
      <Intro />
      <Gesture />
      <Areas />
      <Argentina />
      <Reports />
      <Closing />
    </div>
  );
}
