import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import { Crumbs } from "../components/PageHero.jsx";
import { SHOP, asset } from "../data/products.js";
import { reduced } from "../hooks/useReveal.js";
import { ENCUESTA, HERO, MARQUEE, MOMENTOS, MOMENTOS_TITLE, PAUSA, REDES, buildIcs, inviteUrl, nextDays, parseSlot } from "../data/comidas.js";

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22">
    <path d="M5 12h13m-5-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SOCIAL_ICONS = {
  facebook: <path d="M14 8.5V7c0-.8.2-1.2 1.3-1.2H17V3h-2.5C11.8 3 10.6 4.600 10.600 6.800v1.700H8.500V11.500h2.100V21H14v-9.500h2.600l.4-3z" />,
  instagram: (
    <>
      <rect x="3.500" y="3.500" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.200" cy="6.800" r="1.200" />
    </>
  ),
  youtube: (
    <>
      <path d="M21.600 7.600a2.600 2.600 0 0 0-1.800-1.800C18.200 5.400 12 5.400 12 5.400s-6.200 0-7.800.4A2.600 2.600 0 0 0 2.400 7.600C2 9.200 2 12 2 12s0 2.800.4 4.400a2.600 2.600 0 0 0 1.800 1.800c1.600.4 7.800.4 7.800.4s6.200 0 7.800-.4a2.600 2.600 0 0 0 1.800-1.800c.4-1.600.4-4.400.4-4.400s0-2.800-.4-4.400z" />
      <path d="m10 15 5-3-5-3z" fill="#fff6e5" />
    </>
  ),
};

const fmt = (ms) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

/* ---------- Hero ---------- */
function Hero() {
  const toSurvey = () => document.getElementById("pregunta")?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
  const words = HERO.title.split(" ");
  return (
    <section className="cmhero" aria-labelledby="cm-title">
      <picture className="cmhero__pic">
        <source media="(max-width: 760px)" srcSet={asset("cm-hero-m.jpg")} />
        <img src={asset("cm-hero.jpg")} alt="Una familia se ríe en la cocina mientras come, con una botella de Coca‑Cola sobre la mesa" fetchpriority="high" />
      </picture>
      <div className="cmhero__shade" aria-hidden="true" />
      <Header />
      <div className="cmclock" aria-hidden="true">
        <svg viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="54" className="cmclock__face" />
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1="60" y1="12" x2="60" y2={i % 3 === 0 ? 22 : 17} transform={`rotate(${i * 30} 60 60)`} className="cmclock__tick" />
          ))}
          <line x1="60" y1="60" x2="60" y2="30" className="cmclock__min" />
          <line x1="60" y1="60" x2="60" y2="38" className="cmclock__hr" />
          <circle cx="60" cy="60" r="4" fill="#e60000" />
        </svg>
        <i style={{ "--n": 0 }} />
        <i style={{ "--n": 1 }} />
        <i style={{ "--n": 2 }} />
      </div>
      <div className="cmhero__in">
        <Crumbs items={[{ label: "Coca‑Cola AR", to: "/" }, { label: "Coca‑Cola y tus comidas" }]} />
        <h1 id="cm-title" className="cmhero__title">
          {words.map((w, i) => (
            <span key={i}>
              <span style={{ "--w": i }}>{w}</span>
              {i < words.length - 1 ? " " : null}
            </span>
          ))}
        </h1>
        <p className="cmhero__lead">{HERO.lead}</p>
        <div className="cmhero__cta">
          <button type="button" className="btn btn--white" onClick={toSurvey}>
            {HERO.cta}
            <Arrow />
          </button>
        </div>
      </div>
      <div className="cmgingham cmgingham--hero" aria-hidden="true" />
    </section>
  );
}

function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="cmmq" aria-hidden="true">
      <div className="cmmq__t">
        {[0, 1].map((k) => (
          <span key={k}>
            {row.map((w, i) => (
              <span key={i}>
                {w}
                <em>●</em>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Pause timer ---------- */
const R = 108;
const C = 2 * Math.PI * R;

function Pausa() {
  const [mins, setMins] = useState(PAUSA.options[1]);
  const [phase, setPhase] = useState("idle"); // idle | running | paused | done
  const [left, setLeft] = useState(PAUSA.options[1] * 60000);
  const endRef = useRef(0);
  const total = mins * 60000;

  useEffect(() => {
    if (phase !== "running") return undefined;
    const id = setInterval(() => {
      const rest = endRef.current - Date.now();
      if (rest <= 0) {
        setLeft(0);
        setPhase("done");
      } else setLeft(rest);
    }, 250);
    return () => clearInterval(id);
  }, [phase]);

  const pick = (m) => {
    if (phase === "running") return;
    setMins(m);
    setLeft(m * 60000);
    setPhase("idle");
  };
  const start = () => {
    endRef.current = Date.now() + left;
    setPhase("running");
  };
  const pause = () => {
    setLeft(Math.max(0, endRef.current - Date.now()));
    setPhase("paused");
  };
  const reset = () => {
    setLeft(total);
    setPhase("idle");
  };

  const status = { idle: "", running: PAUSA.waiting, paused: "En pausa. Cuando quieras, seguimos.", done: PAUSA.done }[phase];
  const live = { idle: "", running: `Temporizador en marcha. ${PAUSA.waiting}`, paused: "Temporizador pausado.", done: PAUSA.done }[phase];
  const frac = total ? left / total : 0;

  return (
    <section id="pausa" className={`cmsec cmsec--pausa is-${phase}`} aria-labelledby="cm-pausa">
      <div className="cmwrap cmpausa">
        <div className="cmpausa__pic" data-reveal>
          <img src={asset("cm-pausa.jpg")} alt="Una familia se ríe alrededor de una mesa con lasaña, ensalada y Coca‑Cola" loading="lazy" />
          <span className="cmpausa__plate" aria-hidden="true" />
        </div>
        <div className="cmpausa__tx">
          <p className="cmeyebrow" data-reveal>
            Tu momento
          </p>
          <h2 id="cm-pausa" className="cmh2" data-reveal>
            {PAUSA.title}
          </h2>
          <p className="cmlead" data-reveal>
            {PAUSA.lead}
          </p>

          <div className="cmtimer" data-reveal>
            <div className="cmtimer__opts" role="group" aria-label="Duración de la pausa">
              {PAUSA.options.map((m) => (
                <button key={m} type="button" aria-pressed={mins === m} disabled={phase === "running"} onClick={() => pick(m)}>
                  {m} min
                </button>
              ))}
            </div>
            <div className="cmtimer__dial">
              <svg viewBox="0 0 240 240" aria-hidden="true">
                <circle cx="120" cy="120" r={R} className="cmtimer__track" />
                <circle cx="120" cy="120" r={R} className="cmtimer__arc" strokeDasharray={C} strokeDashoffset={C * (1 - frac)} transform="rotate(-90 120 120)" />
              </svg>
              <div className="cmtimer__read" role="timer" aria-live="off" aria-label={`Tiempo restante ${fmt(left)}`}>
                <b>{fmt(left)}</b>
                <small>{phase === "done" ? "listo" : "min y seg"}</small>
              </div>
            </div>
            <div className="cmtimer__btns">
              {phase === "running" ? (
                <button type="button" className="btn btn--white" onClick={pause}>
                  Pausar
                </button>
              ) : (
                <button type="button" className="btn btn--red" onClick={start} disabled={phase === "done"}>
                  {phase === "paused" ? "Seguir" : "Empezar"}
                </button>
              )}
              <button type="button" className="btn btn--line cmtimer__reset" onClick={reset} disabled={phase === "idle"}>
                Reiniciar
              </button>
            </div>
            <p className="cmtimer__msg" aria-hidden="true">
              {status}
            </p>
            <p className="sr-only" role="status" aria-live="polite">
              {live}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Moment cards ---------- */
function MomentCard({ m, open, onToggle }) {
  const days = useMemo(() => nextDays(7), []);
  const [day, setDay] = useState(days[0].value);
  const [time, setTime] = useState(m.hour);
  const [saved, setSaved] = useState(null);
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const start = parseSlot(day, time);
    if (!start) {
      setError("Elegí un día y una hora válidos.");
      return;
    }
    setError("");
    const blob = new Blob([buildIcs(m.title, start)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${m.id}-el-mundo-puede-esperar.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    setSaved({ dayLabel: days.find((d) => d.value === day).label.split(", ").pop(), time });
  };

  const panelId = `cm-panel-${m.id}`;
  return (
    <li className="cmcard" data-reveal>
      <div className="cmcard__plate">
        <img src={asset(m.img)} alt={m.alt} loading="lazy" />
      </div>
      <h3>{m.title}</h3>
      <p>{m.text}</p>
      <button type="button" className="btn btn--red cmcard__btn" aria-label={`Reservar momento: ${m.title}`} aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
        Reservar momento
      </button>
      {open && (
        <form id={panelId} className="cmpanel" onSubmit={submit} noValidate>
          <label>
            Día
            <select value={day} onChange={(e) => setDay(e.target.value)}>
              {days.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Hora
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
          </label>
          {error && (
            <p className="cmpanel__err" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="btn btn--ink">
            Descargar para mi calendario
          </button>
          {saved && (
            <div className="cmpanel__ok" role="status">
              <span>¡Listo! Guardá el archivo .ics en tu calendario.</span>
              <a className="btn btn--wa" href={inviteUrl(m.title, saved.dayLabel, saved.time)} target="_blank" rel="noopener noreferrer">
                Invitar por WhatsApp
              </a>
            </div>
          )}
        </form>
      )}
    </li>
  );
}

function Momentos() {
  const [open, setOpen] = useState(null);
  return (
    <section id="momentos" className="cmsec cmsec--cream" aria-labelledby="cm-momentos">
      <div className="cmwrap">
        <h2 id="cm-momentos" className="cmh2" data-reveal>
          {MOMENTOS_TITLE}
        </h2>
        <ul className="cmcards">
          {MOMENTOS.map((m) => (
            <MomentCard key={m.id} m={m} open={open === m.id} onToggle={() => setOpen(open === m.id ? null : m.id)} />
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Survey ---------- */
function Encuesta() {
  const [choice, setChoice] = useState(() => {
    try {
      return localStorage.getItem(ENCUESTA.storeKey) || "";
    } catch {
      return "";
    }
  });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!choice) {
      setError(true);
      return;
    }
    setError(false);
    try {
      localStorage.setItem(ENCUESTA.storeKey, choice);
    } catch {
      /* private mode: the thank-you still shows */
    }
    setSent(true);
  };
  const picked = ENCUESTA.options.find((o) => o.id === choice);

  return (
    <section id="pregunta" className="cmsec cmsec--red" aria-labelledby="cm-pregunta">
      <div className="cmgingham cmgingham--top" aria-hidden="true" />
      <div className="cmwrap cmsurvey">
        <h2 id="cm-pregunta" className="cmh2 cmh2--light" data-reveal>
          {ENCUESTA.title}
        </h2>
        {sent ? (
          <div className="cmthanks" role="status">
            {picked && <img src={asset(picked.img)} alt="" />}
            <h3>{ENCUESTA.thanks}</h3>
            <p>{ENCUESTA.thanksText}</p>
            <button type="button" className="btn btn--line" onClick={() => setSent(false)}>
              Cambiar mi elección
            </button>
          </div>
        ) : (
          <form className="cmform" onSubmit={submit} noValidate data-reveal>
            <fieldset>
              <legend>{ENCUESTA.question}</legend>
              <p className="cmform__lead">{ENCUESTA.lead}</p>
              <div className="cmopts">
                {ENCUESTA.options.map((o) => (
                  <label key={o.id} className={choice === o.id ? "is-on" : ""}>
                    <input type="radio" name="cm-comida" value={o.id} checked={choice === o.id} onChange={() => { setChoice(o.id); setError(false); }} />
                    <img src={asset(o.img)} alt={o.alt} loading="lazy" />
                    <span>{o.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            {error && (
              <p className="cmform__err" role="alert">
                Elegí una opción para enviar.
              </p>
            )}
            <button type="submit" className="btn btn--white">
              {ENCUESTA.send}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

/* ---------- Socials + closing ---------- */
function Cierre() {
  return (
    <section className="cmsec cmsec--dark cmclose" aria-labelledby="cm-redes">
      <div className="cmwrap">
        <h2 id="cm-redes" className="cmh3" data-reveal>
          Seguí nuestras redes
        </h2>
        <ul className="cmsocial" data-reveal>
          {REDES.map((r) => (
            <li key={r.id}>
              <a href={r.href} target="_blank" rel="noopener noreferrer" aria-label={r.label}>
                <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
                  {SOCIAL_ICONS[r.id]}
                </svg>
              </a>
            </li>
          ))}
        </ul>
        <p className="cmclose__big" data-reveal>
          Hay momentos en los que el mundo puede esperar.
        </p>
        <div className="cmclose__cta" data-reveal>
          <a className="btn btn--red" href={SHOP}>
            Tienda online
            <Arrow />
          </a>
          <Link className="btn btn--line" to="/brands/coca-cola">
            Conocé Coca‑Cola
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Comidas() {
  return (
    <>
      <Hero />
      <Marquee />
      <Pausa />
      <Momentos />
      <Encuesta />
      <Cierre />
    </>
  );
}
