import { useCallback, useEffect, useRef, useState } from "react";
import Header from "../components/Header.jsx";
import { Crumbs } from "../components/PageHero.jsx";
import { asset } from "../data/products.js";
import { reduced } from "../hooks/useReveal.js";
import { AWARDS, CAMPAIGN_CHIPS, MARQUEE, MEDIA_CENTER, OFFICIAL, PHRASES, SOCIAL, VIDEOS } from "../data/juntos.js";

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22">
    <path d="M5 12h13m-5-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const scrollToId = (id) => document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });

/** Thin light-blue / white / light-blue band that draws itself when it enters the viewport. */
function Stripe() {
  return (
    <div className="jtstripe" data-reveal aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section className="jthero jtdark" aria-labelledby="jt-title">
      <picture className="jthero__pic">
        <source media="(max-width: 760px)" srcSet={asset("jt-hero-m.jpg")} />
        <img
          src={asset("jt-hero.jpg")}
          alt="Una familia festeja el cumpleaños de la abuela: la nieta la abraza frente a la torta con velitas, y al costado de la mesa hay una Coca‑Cola Zero retornable"
          fetchpriority="high"
        />
      </picture>
      <div className="jthero__shade" aria-hidden="true" />
      <Header />
      <div className="jthero__in">
        <Crumbs items={[{ label: "Coca‑Cola AR", to: "/" }, { label: "Juntos en Todas" }]} />
        <p className="jthero__kicker">{OFFICIAL.kicker}</p>
        <h1 id="jt-title" className="jthero__title">
          {["Juntos", "en", "Todas"].map((w, i) => (
            <span key={w}>
              <span style={{ "--w": i }}>{w}</span>
              {i < 2 ? " " : null}
            </span>
          ))}
        </h1>
        <div className="jthero__cta">
          <button type="button" className="btn jtbtn--white" onClick={() => scrollToId("video")}>
            Ver el video
            <Arrow />
          </button>
          <button type="button" className="btn btn--line jtbtn--line" onClick={() => scrollToId("frase")}>
            Completá la frase
          </button>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="jtmq" aria-hidden="true">
      <div className="jtmq__t">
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

/* ---------- Manifesto: words light up as you scroll ---------- */
function Manifesto() {
  const ref = useRef(null);
  const words = OFFICIAL.manifesto.split(" ");
  const tail = OFFICIAL.manifestoEnd.split(" ");
  const total = words.length + tail.length;
  const [lit, setLit] = useState(total);

  useEffect(() => {
    if (reduced()) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.35 + r.height)));
      setLit(Math.round(p * 1.08 * total));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [total]);

  return (
    <section className="jtman" aria-labelledby="jt-man-h">
      <h2 id="jt-man-h" className="jt-sr">
        {OFFICIAL.heading}
      </h2>
      <div className="jtwrap">
        <p className="jtman__p" ref={ref}>
          {words.map((w, i) => (
            <span key={i} className={`jtman__w${i < lit ? " is-lit" : ""}`}>
              {w}{" "}
            </span>
          ))}
          <br />
          {tail.map((w, i) => (
            <span key={i} className={`jtman__w jtman__w--red${words.length + i < lit ? " is-lit" : ""}`}>
              {w}
              {i < tail.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

/* ---------- Click-to-load YouTube ---------- */
function Play() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="40" height="40">
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" fill="currentColor" />
    </svg>
  );
}

function VideoPlayer({ video, poster, posterAlt, light, low, small }) {
  const [on, setOn] = useState(false);
  const frame = useRef(null);
  const tilt = useCallback((e) => {
    if (reduced() || !frame.current || e.pointerType === "touch") return;
    const r = frame.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    frame.current.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
    frame.current.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
  }, []);
  const flat = useCallback(() => {
    frame.current?.style.setProperty("--rx", "0deg");
    frame.current?.style.setProperty("--ry", "0deg");
  }, []);
  useEffect(() => {
    if (on) frame.current?.querySelector("iframe")?.focus();
  }, [on]);
  return (
    <div className={`jtvid${low ? " jtvid--low" : ""}${small ? " jtvid--small" : ""}`} data-reveal>
      <div className="jtvid__frame" ref={frame} onPointerMove={tilt} onPointerLeave={flat}>
        {on ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          />
        ) : (
          <button type="button" className="jtvid__poster" onClick={() => setOn(true)} aria-label={`Reproducir video: ${video.title}`}>
            <img src={poster} alt={posterAlt} loading="lazy" />
            <span className="jtvid__play">
              <Play />
            </span>
          </button>
        )}
      </div>
      <a className={`jtvid__link${light ? " is-light" : ""}`} href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer">
        Verlo en YouTube
        <span className="jt-sr"> (se abre en una pestaña nueva)</span>
      </a>
    </div>
  );
}

function VideoOne() {
  return (
    <section className="jtvsec jtdark" id="video" aria-labelledby="jt-v1-h">
      <div className="jtwrap">
        <p className="jteyebrow jteyebrow--light" data-reveal>
          Mirala completa
        </p>
        <h2 id="jt-v1-h" className="jth2" data-reveal>
          Hablamos como vivimos
        </h2>
        <VideoPlayer
          video={VIDEOS.one}
          poster={asset("jt-video1.jpg")}
          posterAlt="Fondo rojo con el logo de Coca‑Cola y el lema Juntos en todas, Magia de Verdad"
          light
          low
        />
      </div>
    </section>
  );
}

/* ---------- Complete the phrase ---------- */
function Phrase() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [who, setWho] = useState("");
  const [msg, setMsg] = useState("");
  const msgTimer = useRef(null);

  useEffect(() => {
    if (picked !== null || reduced()) return undefined;
    const t = setInterval(() => setIdx((i) => (i + 1) % PHRASES.length), 2300);
    return () => clearInterval(t);
  }, [picked]);
  useEffect(() => () => clearTimeout(msgTimer.current), []);

  const word = picked !== null ? PHRASES[picked] : null;
  const name = who.trim();
  const text = word ? `Juntos en ${word}${name ? ` con ${name}` : ""}. Juntos en todas.` : "";
  const say = (m) => {
    setMsg(m);
    clearTimeout(msgTimer.current);
    msgTimer.current = setTimeout(() => setMsg(""), 4000);
  };
  const copy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      say("¡Copiada! Ya la podés pegar donde quieras.");
    } catch {
      say("No pudimos copiarla. Seleccioná el texto de la tarjeta y copialo a mano.");
    }
  };
  const shown = word ?? PHRASES[idx];

  return (
    <section className="jtfrase" id="frase" aria-labelledby="jt-f-h">
      <div className="jtwrap">
        <p className="jteyebrow" data-reveal>
          Jugá un rato
        </p>
        <h2 id="jt-f-h" className="jth2" data-reveal>
          Completá la frase
        </h2>
        <p className="jtlead" data-reveal>
          Elegí con qué momento te quedás y armá tu propia versión para mandarla a quien tengas ganas.
        </p>
        <div className="jtroll" data-reveal aria-hidden="true">
          <span className="jtroll__a">Juntos en</span>
          <span className="jtroll__slot">
            <span key={shown} className="jtroll__w">
              {shown}
            </span>
          </span>
        </div>
        <div className="jtchips" role="group" aria-label="Elegí cómo termina la frase" data-reveal>
          {PHRASES.map((p, i) => (
            <button key={p} type="button" className="jtchip" aria-pressed={picked === i} onClick={() => setPicked(i)}>
              {p}
            </button>
          ))}
        </div>
        <div className="jtmake" data-reveal>
          <div className="jtcard jtdark">
            <span className="jtcard__ring" aria-hidden="true" />
            {word ? (
              <p className="jtcard__t" key={text}>
                Juntos en <b>{word}</b>
                {name ? (
                  <>
                    {" "}
                    con <b>{name}</b>
                  </>
                ) : null}
                .<span className="jtcard__sub">Juntos en todas.</span>
              </p>
            ) : (
              <p className="jtcard__t jtcard__t--idle">Elegí una opción y tu frase aparece acá.</p>
            )}
          </div>
          <div className="jtmake__side">
            <label className="jtfield">
              <span>Con (opcional)</span>
              <input type="text" value={who} maxLength={24} placeholder="Un nombre, un grupo…" onChange={(e) => setWho(e.target.value)} autoComplete="off" />
            </label>
            <div className="jtmake__btns">
              {word ? (
                <a className="btn jtbtn--red" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">
                  Mandar por WhatsApp
                  <span className="jt-sr"> (se abre en una pestaña nueva)</span>
                </a>
              ) : (
                <button type="button" className="btn jtbtn--red" disabled>
                  Mandar por WhatsApp
                </button>
              )}
              <button type="button" className="btn jtbtn--ink" onClick={copy} disabled={!word}>
                Copiar frase
              </button>
            </div>
            <p className="jtmake__msg" role="status">
              {msg}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Awards ---------- */
function Trophy({ kind }) {
  if (kind === "cup")
    return (
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <defs>
          <linearGradient id="jtgold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffe9a0" />
            <stop offset=".5" stopColor="#f2b52c" />
            <stop offset="1" stopColor="#b87a0a" />
          </linearGradient>
        </defs>
        <path d="M26 14h44v26c0 13-10 22-22 22S26 53 26 40Z" fill="url(#jtgold)" />
        <path d="M26 20H12c0 14 6 22 17 24M70 20h14c0 14-6 22-17 24" fill="none" stroke="#d9972a" strokeWidth="5" strokeLinecap="round" />
        <path d="M48 62v14M32 84h32" stroke="#b87a0a" strokeWidth="7" strokeLinecap="round" />
        <path d="m48 22 3.6 7.3 8 1.2-5.8 5.6 1.4 8L48 40.3l-7.2 3.8 1.4-8-5.8-5.6 8-1.2Z" fill="#fff6e5" opacity=".9" />
      </svg>
    );
  if (kind === "medal")
    return (
      <svg viewBox="0 0 96 96" aria-hidden="true">
        <defs>
          <linearGradient id="jtsilver" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset=".5" stopColor="#c3ccd6" />
            <stop offset="1" stopColor="#7e8896" />
          </linearGradient>
        </defs>
        <path d="M30 6h14l8 30H38ZM66 6H52l-8 30h14Z" fill="#5aa6de" />
        <circle cx="48" cy="60" r="28" fill="url(#jtsilver)" />
        <circle cx="48" cy="60" r="21" fill="none" stroke="#7e8896" strokeWidth="2" strokeDasharray="3 4" />
        <path d="m48 46 4.4 9 9.9 1.4-7.2 7 1.7 9.8L48 68.5l-8.8 4.7 1.7-9.8-7.2-7 9.9-1.4Z" fill="#e60000" />
      </svg>
    );
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <defs>
        <linearGradient id="jtred" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff5a4d" />
          <stop offset="1" stopColor="#b80000" />
        </linearGradient>
      </defs>
      <path d="m48 6 11.6 23.5 25.9 3.8L66.8 51.600l4.4 25.800L48 65.200 24.800 77.400l4.400-25.800L10.500 33.300l25.900-3.800Z" fill="url(#jtred)" />
      <path d="m48 24 5.4 11 12 1.8-8.700 8.400 2 12L48 51.500 37.300 57.200l2-12L30.600 36.800l12-1.800Z" fill="#fff6e5" />
    </svg>
  );
}

function AwardCard({ a }) {
  const ref = useRef(null);
  const move = (e) => {
    if (reduced() || e.pointerType === "touch" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--rx", `${(-((e.clientY - r.top) / r.height - 0.5) * 8).toFixed(2)}deg`);
    ref.current.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 8).toFixed(2)}deg`);
  };
  const leave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };
  return (
    <li className="jtaw" data-reveal>
      <article className="jtaw__in" ref={ref} onPointerMove={move} onPointerLeave={leave}>
        <div className="jtaw__art">
          <Trophy kind={a.kind} />
        </div>
        <p className="jtaw__num">
          <span>
            <span aria-hidden="true" className="jt-fadein">{a.value}</span>
            <span className="jt-sr">{a.value}</span>
          </span> <small>{a.unit}</small>
        </p>
        <h3 className="jtaw__h">{a.title}</h3>
        <p className="jtaw__p">{a.text}</p>
        <ul className="jtaw__tags">
          {a.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </article>
    </li>
  );
}

function Awards() {
  return (
    <section className="jtprem" aria-labelledby="jt-p-h">
      <div className="jtwrap">
        <h2 id="jt-p-h" className="jth2 jth2--c" data-reveal>
          {OFFICIAL.premiosTitle}
        </h2>
        <p className="jtlead jtlead--c" data-reveal>
          {OFFICIAL.premiosText}
        </p>
        <ul className="jtawards">
          {AWARDS.map((a) => (
            <AwardCard key={a.id} a={a} />
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Campaign card ---------- */
function Campaign() {
  const c = OFFICIAL.campaign;
  return (
    <section className="jtcamp" aria-labelledby="jt-c-h">
      <div className="jtwrap">
        <div className="jtcamp__card jtdark" data-reveal>
          <picture className="jtcamp__pic">
            <source media="(max-width: 760px)" srcSet={asset("jt-brindis-m.jpg")} />
            <img src={asset("jt-brindis.jpg")} alt="Dos manos brindan chocando botellas de Coca‑Cola Zero" loading="lazy" />
          </picture>
          <div className="jtcamp__txt">
            <p className="jteyebrow jteyebrow--light">{c.pre}</p>
            <h2 id="jt-c-h" className="jth2 jth2--sm">
              {c.title}
            </h2>
            <p className="jtcamp__p">{c.text}</p>
            <ul className="jtcamp__chips">
              {CAMPAIGN_CHIPS.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <a className="btn jtbtn--white" href={MEDIA_CENTER} target="_blank" rel="noopener noreferrer">
              {c.cta}
              <Arrow />
              <span className="jt-sr"> (se abre en una pestaña nueva)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Closing ---------- */
function Closing() {
  return (
    <section className="jtclose jtdark" aria-labelledby="jt-cl-h">
      <div className="jtwrap">
        <h2 id="jt-cl-h" className="jt-sr">
          Un compromiso con la Argentina
        </h2>
        <p className="jtclose__a" data-reveal>
          {OFFICIAL.closing1}
        </p>
        <p className="jtclose__b" data-reveal>
          {OFFICIAL.closing2}
        </p>
        <VideoPlayer
          video={VIDEOS.two}
          poster={asset("jt-video2.jpg")}
          posterAlt="Un camión rojo de reparto recorre un camino de tierra entre cerros colorados"
          light
          small
        />
      </div>
    </section>
  );
}

/* ---------- Social ---------- */
const ICONS = {
  facebook: <path d="M14 8.5V7c0-.8.2-1.2 1.300-1.200H17V3h-2.500C11.700 3 10.500 4.600 10.500 6.900v1.600H8V11.500h2.500V21H14v-9.500h2.500l.4-3Z" fill="currentColor" />,
  instagram: (
    <>
      <rect x="3.500" y="3.500" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.200" cy="6.800" r="1.200" fill="currentColor" />
    </>
  ),
  youtube: (
    <>
      <path d="M21.200 8.100c-.2-.9-.9-1.500-1.800-1.700C17.900 6 12 6 12 6s-5.900 0-7.400.4c-.9.200-1.600.8-1.800 1.700C2.400 9.600 2.400 12 2.400 12s0 2.400.4 3.900c.2.900.9 1.500 1.800 1.700C6.100 18 12 18 12 18s5.900 0 7.400-.4c.9-.2 1.600-.8 1.800-1.700.4-1.500.4-3.900.4-3.900s0-2.400-.4-3.900Z" fill="currentColor" />
      <path d="m10 15 5-3-5-3Z" fill="#c80000" />
    </>
  ),
};

function Social() {
  return (
    <section className="jtsoc" aria-labelledby="jt-s-h">
      <div className="jtwrap">
        <h2 id="jt-s-h" className="jth2 jth2--c jth2--sm" data-reveal>
          {OFFICIAL.social}
        </h2>
        <ul className="jtsoc__list" data-reveal>
          {SOCIAL.map((s) => (
            <li key={s.id}>
              <a className="jtsoc__a" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (se abre en una pestaña nueva)`}>
                <svg viewBox="0 0 24 24" aria-hidden="true" width="30" height="30">
                  {ICONS[s.id]}
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function JuntosEnTodas() {
  return (
    <div className="jt">
      <Hero />
      <Marquee />
      <Manifesto />
      <Stripe />
      <VideoOne />
      <Stripe />
      <Phrase />
      <Stripe />
      <Awards />
      <Campaign />
      <Stripe />
      <Closing />
      <Social />
    </div>
  );
}
