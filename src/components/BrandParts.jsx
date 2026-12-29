import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { asset } from "../data/products.js";
import { reduced } from "../hooks/useReveal.js";

/** Secondary navigation inside a brand (e.g. Fanta | Productos). */
export function SubNav({ items, current }) {
  return (
    <nav className="subnav" aria-label="Secciones de la marca">
      {items.map((it) => (
        <Link key={it.to} to={`/brands/${it.to}`} aria-current={it.to === current ? "page" : undefined}>
          {it.label}
        </Link>
      ))}
    </nav>
  );
}

/** One product: coloured stage, copy and a native <details> with the legal / nutrition text. */
export function ProductCard({ p }) {
  return (
    <article className="prod" data-reveal style={{ "--bg": p.bg, "--ink": p.ink, "--glow": p.glow }}>
      <div className="prod__stage">
        <span className="prod__word" aria-hidden="true">
          {p.big}
        </span>
        <img src={p.img} alt={`Producto ${p.name}`} loading="lazy" />
      </div>
      <div className="prod__body">
        {p.tag && <p className="prod__tag">{p.tag}</p>}
        <h3>{p.name}</h3>
        {p.desc && <p className="prod__desc">{p.desc}</p>}
        {p.formats?.length > 0 && (
          <ul className="prod__formats" aria-label="Formatos disponibles">
            {p.formats.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        )}
        {p.info.length > 0 && (
          <details className="prod__info">
            <summary>
              <span>Información nutricional</span>
              <svg width="16" height="16" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <div className="prod__legal">
              {p.info.map((x, i) =>
                x.h ? (
                  <h4 key={i}>{x.h}</h4>
                ) : (
                  <p key={i}>{x.p}</p>
                )
              )}
            </div>
          </details>
        )}
      </div>
    </article>
  );
}

export function ProductGrid({ title, products, id }) {
  return (
    <section className="sec" aria-labelledby={id}>
      <h2 id={id} data-reveal>
        {title}
      </h2>
      <div className="pgrid">
        {products.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
    </section>
  );
}

/** Image carousel (Sprite): previous/next, dots, 5 s autoplay that pauses on hover/focus. */
export function Carousel({ slides, label }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = slides.length;
  const timer = useRef(null);
  useEffect(() => {
    if (paused || reduced() || n < 2) return;
    timer.current = setInterval(() => setI((v) => (v + 1) % n), 5000);
    return () => clearInterval(timer.current);
  }, [paused, n]);
  const go = (d) => setI((v) => (v + d + n) % n);
  return (
    <section
      className="car"
      aria-roledescription="carrusel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="car__track" style={{ transform: `translateX(-${i * 100}%)` }} aria-live={paused ? "polite" : "off"}>
        {slides.map((s, k) => (
          <figure key={s.img} className="car__slide" role="group" aria-roledescription="diapositiva" aria-label={`${k + 1} de ${n}`} aria-hidden={k !== i}>
            <img src={asset(s.img)} alt={s.alt} loading={k ? "lazy" : "eager"} />
          </figure>
        ))}
      </div>
      <button type="button" className="car__btn car__btn--prev" aria-label="Anterior" onClick={() => go(-1)}>
        ‹
      </button>
      <button type="button" className="car__btn car__btn--next" aria-label="Siguiente" onClick={() => go(1)}>
        ›
      </button>
      <div className="car__dots">
        {slides.map((s, k) => (
          <button key={s.img} type="button" aria-label={`Ir a la diapositiva ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} />
        ))}
      </div>
    </section>
  );
}

/** Campaign / promo cards. `ended` dims the card and adds the "Finalizada" label. */
export function Campaigns({ items }) {
  return (
    <section className="sec" aria-label="Novedades">
      <div className="camps">
        {items.map((c) => (
          <article key={c.title} className={`camp${c.ended ? " camp--ended" : ""}`} data-reveal>
            <div className="camp__img">
              <img src={asset(c.img)} alt={c.alt} loading="lazy" />
            </div>
            <div className="camp__tx">
              {c.ended && <span className="chip">Finalizada</span>}
              {c.kicker && <p className="camp__kicker">{c.kicker}</p>}
              <h2>{c.title}</h2>
              <p>{c.text}</p>
              {c.cta && c.href && (
                <a className="btn btn--red" href={c.href}>
                  {c.cta}
                </a>
              )}
              {c.cta && c.route && (
                <Link className="btn btn--red" to={c.route}>
                  {c.cta}
                </Link>
              )}
              {c.cta && c.to && (
                <Link className="btn btn--red" to={`/brands/${c.to}`}>
                  {c.cta}
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Banner({ img, alt = "" }) {
  return (
    <section className="sec" style={{ paddingTop: 56 }}>
      <figure className="banner" data-reveal>
        <img src={asset(img)} alt={alt} loading="lazy" />
      </figure>
    </section>
  );
}

export function Recycle({ r }) {
  return (
    <section className="sec" aria-labelledby="h-recycle">
      <div className="recycle" data-reveal>
        <div className="recycle__tx">
          <p className="camp__kicker">{r.kicker}</p>
          <h2 id="h-recycle">{r.title}</h2>
          <ol>
            {r.steps.map((s, i) => (
              <li key={s}>
                <b>{i + 1}</b>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </div>
        <img src={asset(r.img)} alt={r.alt} loading="lazy" />
      </div>
    </section>
  );
}

const SOC_ICONS = {
  facebook: <path d="M14 8.5V7c0-.8.2-1.2 1.3-1.2H17V3h-2.5C11.8 3 10.6 4.6 10.6 6.8v1.7H8.5v3h2.1V21H14v-9.5h2.6l.4-3z" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.2" cy="6.8" r="1.2" />
    </>
  ),
  youtube: (
    <>
      <path d="M21.6 7.6a2.6 2.6 0 0 0-1.8-1.8C18.2 5.4 12 5.4 12 5.4s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.6C2 9.2 2 12 2 12s0 2.8.4 4.4a2.6 2.6 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8c.4-1.6.4-4.4.4-4.4s0-2.8-.4-4.4z" />
      <path d="m10 15 5-3-5-3z" style={{ fill: "var(--k)" }} />
    </>
  ),
};
const socIcon = (label) => SOC_ICONS[Object.keys(SOC_ICONS).find((k) => label.toLowerCase().includes(k))] || <path d="M5 12h13m-5-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />;

/** Social band colours per brand: [background, ink (text, icon discs, snow), glow]. Same palette as each brand's hero. */
const SOC_PALETTE = {
  "coca-cola": ["#ea0000", "#ffffff", "#ff4d4d"],
  fanta: ["#f58220", "#2a1205", "#ffb066"],
  sprite: ["#067a38", "#ffffff", "#7be05a"],
  powerade: ["#0a4fd6", "#ffffff", "#4fa3ff"],
  smartwater: ["#bfe3f5", "#06304a", "#ffffff"],
  ades: ["#f58a1f", "#2a1205", "#ffc27a"],
};

export function Social({ links, brand = "coca-cola" }) {
  const [b, k, g] = SOC_PALETTE[brand] || SOC_PALETTE["coca-cola"];
  if (!links?.length) return null;
  return (
    <section className="sec soc" aria-labelledby="h-soc">
      <div className="soc__band" data-reveal style={{ "--b": b, "--k": k, "--g": g }}>
        <div className="soc__snow" aria-hidden="true">
          {Array.from({ length: 14 }, (_, i) => (
            <i key={i} style={{ "--i": i }} />
          ))}
        </div>
        <h2 id="h-soc">Seguí nuestras redes</h2>
        <p className="soc__lead">Sumate y compartí tus momentos.</p>
        <ul>
          {links.map((l) => (
            <li key={l.label}>
              <a className="soc__btn" href={l.href} target="_blank" rel="noopener noreferrer">
                <span className="soc__ic">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    {socIcon(l.label)}
                  </svg>
                </span>
                <span>{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function BackLink({ back }) {
  if (!back) return null;
  return (
    <p className="back">
      <Link className="btn btn--line" to={`/brands/${back.to}`}>
        ← {back.label}
      </Link>
    </p>
  );
}

