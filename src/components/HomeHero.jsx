import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Header from "./Header.jsx";
import { asset } from "../data/products.js";
import { reduced } from "../hooks/useReveal.js";

/** Deterministic pseudo-random list (same hero on every render, no layout jitter). */
function rnd(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function Snow({ n = 44 }) {
  const flakes = useMemo(() => {
    const r = rnd(11);
    return Array.from({ length: n }, () => ({
      "--x": `${(r() * 100).toFixed(1)}%`,
      "--y": `${(r() * 100).toFixed(1)}%`,
      "--s": `${(3 + r() * 6).toFixed(1)}px`,
      "--d": `${(9 + r() * 10).toFixed(1)}s`,
      "--dl": `${(-r() * 18).toFixed(1)}s`,
      "--sw": `${(r() * 80 - 40).toFixed(0)}px`,
      "--o": (0.35 + r() * 0.65).toFixed(2),
    }));
  }, [n]);
  return (
    <div className="hmsnow" aria-hidden="true">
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
    <div className="hmlights" aria-hidden="true">
      <svg viewBox="0 0 1000 60" preserveAspectRatio="none">
        <path d={wire} fill="none" stroke="#1b1b1b" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      {Array.from({ length: BULBS }, (_, i) => (
        <b key={i} style={{ "--l": `${((i + 0.5) / BULBS) * 100}%`, "--i": i }} />
      ))}
    </div>
  );
}

/** Crown bottle cap drawn in SVG (21 scallops, like the real thing). */
function Cap({ id }) {
  const d = useMemo(() => {
    const teeth = 21;
    let p = "";
    for (let i = 0; i < teeth * 2; i++) {
      const a = (i / (teeth * 2)) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 ? 40 : 48;
      p += `${i ? "L" : "M"}${(50 + Math.cos(a) * r).toFixed(2)} ${(50 + Math.sin(a) * r).toFixed(2)}`;
    }
    return `${p}Z`;
  }, []);
  return (
    <svg className="hmcap" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}g`} cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#ff4a3d" />
          <stop offset=".6" stopColor="#e60000" />
          <stop offset="1" stopColor="#9d0000" />
        </radialGradient>
      </defs>
      <path d={d} fill={`url(#${id}g)`} stroke="#7a0000" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="50" cy="50" r="33" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.5" />
      <path d="M20 56C32 44 40 66 52 54S70 48 80 54" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <text x="50" y="42" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontStyle="italic" fontWeight="700" fontSize="15" fill="#fff">
        Coca‑Cola
      </text>
    </svg>
  );
}

const SEAL = "COMPARTÍ UNA COCA‑COLA · FELICES FIESTAS · JUNTOS EN TODAS · ";
const BURST = Array.from({ length: 26 }, (_, i) => {
  const r = rnd(97 + i * 13);
  return {
    "--a": `${((i / 26) * 360 + r() * 10).toFixed(0)}deg`,
    "--r": `${(110 + r() * 190).toFixed(0)}px`,
    "--s": `${(10 + r() * 18).toFixed(0)}px`,
    "--dl": `${(r() * 120).toFixed(0)}ms`,
    "--k": i % 3, // 0 = star, 1 = bubble, 2 = spark
  };
});
const FIZZ = Array.from({ length: 16 }, (_, i) => {
  const r = rnd(31 + i * 7);
  const size = 6 + r() * 16;
  return {
    "--s": `${size.toFixed(1)}px`,
    "--l": `${(18 + r() * 64).toFixed(0)}%`,
    "--d": `${(4 + r() * 4).toFixed(1)}s`,
    "--dl": `${(-r() * 8).toFixed(1)}s`,
    "--dx": `${((r() - 0.5) * 50).toFixed(0)}px`,
  };
});
const HEADLINE = ["Esperaste", "las", "fiestas", "todo", "el", "año."];
const HEADLINE2 = ["Disfrutémoslas", "juntos."];

/* ---------- Hero ---------- */
export function HomeHero() {
  const rootRef = useRef(null);
  const timer = useRef(null);
  const [count, setCount] = useState(0);
  const [on, setOn] = useState(false);

  // Soft parallax: pointer on desktop, tilt on phones. Sets two CSS variables, no re-render.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || reduced()) return;
    const set = (x, y) => {
      el.style.setProperty("--mx", Math.max(-1, Math.min(1, x)).toFixed(3));
      el.style.setProperty("--my", Math.max(-1, Math.min(1, y)).toFixed(3));
    };
    const onMove = (e) => {
      const b = el.getBoundingClientRect();
      set(((e.clientX - b.left) / b.width) * 2 - 1, ((e.clientY - b.top) / b.height) * 2 - 1);
    };
    const onLeave = () => set(0, 0);
    const onTilt = (e) => {
      if (e.gamma == null) return;
      set(e.gamma / 30, (e.beta - 50) / 40);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    window.addEventListener("deviceorientation", onTilt);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("deviceorientation", onTilt);
    };
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  const pop = () => {
    clearTimeout(timer.current);
    setCount((c) => c + 1);
    setOn(true);
    timer.current = setTimeout(() => setOn(false), 2200);
  };

  const toCards = () => document.getElementById("hm-mueve")?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });

  return (
    <>
      <section className={`hmhero${on ? " is-pop" : ""}`} ref={rootRef} aria-labelledby="hm-title">
        <Header />
        <Lights />
        <Snow />

        <div className="hmhero__in">
          <p className="hmhero__kicker">Compartí estas fiestas con Coca‑Cola</p>
          <h1 id="hm-title" className="hmhero__title">
            <span className="hmhero__l1">
              {HEADLINE.map((w, i) => (
                <span key={w}>
                  <span className="hmw">
                    <span style={{ "--w": i }}>{w}</span>
                  </span>{" "}
                </span>
              ))}
            </span>
            <span className="hmhero__l2">
              {HEADLINE2.map((w, i) => (
                <span key={w}>
                  <span className="hmw">
                    <span style={{ "--w": i + HEADLINE.length }}>{w}</span>
                  </span>{" "}
                </span>
              ))}
            </span>
          </h1>
          <p className="hmhero__lead">Descubrí todas las maneras para celebrar durante esta temporada con Coca‑Cola.</p>
          <div className="hmhero__cta">
            <button type="button" className={`hmpop${on ? " is-on" : ""}`} onClick={pop} aria-describedby="hm-say">
              <span key={count} className="hmpop__cap">
                <Cap id="hmcap" />
              </span>
              <span className="hmpop__t">
                <b>Destapá la magia</b>
                <small>Tocá la chapita y brindá</small>
              </span>
            </button>
            <button type="button" className="btn btn--outline-w hmhero__more" onClick={toCards}>
              Descubrí más
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 5v13m-6-5 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <p id="hm-say" className="hmhero__count" role="status">
            {count === 0 ? "" : `¡Salud! Llevamos ${count} brindis.`}
          </p>
        </div>

        {/* stage: classic glass bottle (protagonist) + seal of rotating text + framed family photo */}
        <div className="hmstage">
          <div className="hmstage__par">
            <span className="hmring" aria-hidden="true" />
            <span className="hmring" aria-hidden="true" />
            <span className="hmring" aria-hidden="true" />
            <span className="hmdisc" aria-hidden="true" />
            <div className="hmseal" aria-hidden="true">
              <svg viewBox="0 0 300 300">
                <defs>
                  <path id="hm-circ" d="M150 150m-124 0a124 124 0 1 1 248 0a124 124 0 1 1-248 0" />
                </defs>
                <circle cx="150" cy="150" r="147" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="1.2" strokeDasharray="1.5 7" strokeLinecap="round" />
                <text className="hmseal__t">
                  <textPath href="#hm-circ" startOffset="0" textLength="776" lengthAdjust="spacing">
                    {SEAL}
                  </textPath>
                </text>
              </svg>
            </div>
            <figure className="hmfam">
              <img src={asset("hm-family.webp")} alt="Una familia brinda con vasos de Coca‑Cola en una mesa de Navidad" width="480" height="580" loading="eager" />
            </figure>
            <div className={`hmbottle${on ? " is-fizz" : ""}`} aria-hidden="true">
              <div className="hmbottle__fizz">
                {FIZZ.map((b, i) => (
                  <i key={i} style={b} />
                ))}
              </div>
              <div className="hmbottle__float">
                <img src={asset("hm-bottle-vidrio.webp")} alt="" width="350" height="1204" fetchpriority="high" />
              </div>
              <span className="hmbottle__shadow" />
              <div key={count} className={`hmburst${count ? " go" : ""}`}>
                {BURST.map((p, i) => (
                  <i key={i} style={p} />
                ))}
              </div>
            </div>
          </div>
          <p className={`hmsalud${on ? " is-on" : ""}`} aria-hidden="true">
            ¡Salud!
          </p>
        </div>

        <svg className="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 90V40C240 0 480 80 720 50S1200 0 1440 40V90Z" fill="#fff6e5" />
        </svg>
      </section>

      <div className="hmmq" aria-hidden="true">
        <div className="hmmq__t">
          {[0, 1].map((k) => (
            <span key={k}>
              {["Compartí", "Brindá", "Juntos", "Fiestas", "En familia"].concat(["Compartí", "Brindá", "Juntos", "Fiestas", "En familia"]).map((w, i) => (
                <span key={i}>
                  {w}
                  <em>✶</em>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

/* ---------- Feature cards ---------- */
const CARDS = [
  { to: "/navidad", img: "xm-mesa.jpg", pos: "50% 30%", tag: "Fiestas", title: "Navidad", text: "La espera terminó. En estas fiestas, conectá con la magia y creá recuerdos inolvidables.", c: "#ea0000" },
  { to: "/juntos-en-todas", img: "jt-hero.jpg", pos: "60% 20%", tag: "Compartir", title: "Juntos en Todas", text: "Celebrá cada momento con Coca‑Cola y viví la magia de compartir cada experiencia.", c: "#0b0b0b" },
  { to: "/coca-cola-y-tus-comidas", img: "cm-pizza.jpg", pos: "50% 50%", tag: "En la mesa", title: "Coca‑Cola y tus comidas", text: "Hay momentos que merecen una pausa: hacé de tu comida un momento especial.", c: "#b85a00" },
  { to: "/coke-studio", img: "cs-hero.jpg", pos: "50% 40%", tag: "Música", title: "Coke Studio", text: "Explorá la magia de la música con Coke Studio Argentina. Descubrí lo último en festivales.", c: "#5b1fb0" },
];

function FeatureCard({ c, i }) {
  return (
    <li data-reveal style={{ "--c": c.c }}>
      <Link to={c.to} className="hmcard" style={{ "--i": i }}>
        <span className="hmcard__img">
          <img src={asset(c.img)} alt="" loading="lazy" style={{ objectPosition: c.pos }} />
        </span>
        <span className="hmcard__body">
          <span className="hmcard__tag">{c.tag}</span>
          <h3>{c.title}</h3>
          <span className="hmcard__text">{c.text}</span>
          <span className="hmcard__go">
            Descubrilo
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h13m-5-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </span>
      </Link>
    </li>
  );
}

export function HomeCards() {
  return (
    <section className="hmmueve" id="hm-mueve" aria-labelledby="hm-mueve-t">
      <div className="hmwrap">
        <p className="hmeyebrow" data-reveal>
          Compartir es lo nuestro
        </p>
        <h2 id="hm-mueve-t" className="hmh2" data-reveal>
          Descubrí lo que más nos mueve
        </h2>
        <ul className="hmcards">
          {CARDS.map((c, i) => (
            <FeatureCard key={c.to} c={c} i={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
