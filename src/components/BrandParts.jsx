import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SITE, asset } from "../data/products.js";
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

export function Social({ links }) {
  if (!links?.length) return null;
  return (
    <section className="sec soc" aria-labelledby="h-soc">
      <h2 id="h-soc" data-reveal>
        Seguí nuestras redes
      </h2>
      <ul data-reveal>
        {links.map((l) => (
          <li key={l.label}>
            <a className="btn btn--line" href={l.href}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>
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

export const officialUrl = (p) => `${SITE}${p}`;
