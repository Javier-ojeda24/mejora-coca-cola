import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { SHOP, SITE, asset } from "../data/products.js";

// Same navigation as coca-cola.com/ar/es. Sections that are not rebuilt yet point to the official site.
// Descriptions are the official page copy (meta description / page text); images come from the same pages.
const DISCOVER = [
  { label: "Navidad", img: "b-xmas.jpg", to: "/navidad", href: `${SITE}/offerings/navidad`, text: "La espera terminó. En estas fiestas, conectá con la magia y creá recuerdos inolvidables." },
  { label: "Coca‑Cola y tus comidas", img: "b-lasagna.webp", to: "/coca-cola-y-tus-comidas", href: `${SITE}/offerings/coca-cola-y-tus-comidas`, text: "Hay momentos que merecen una pausa: hacé de tu comida un momento especial." },
  { label: "Juntos en Todas", img: "nav-juntos.webp", to: "/juntos-en-todas", href: `${SITE}/offerings/juntos-en-todas`, text: "Celebrá cada momento con Coca‑Cola y viví la magia de compartir cada experiencia." },
  { label: "Coke Studio", img: "coke-studio.jpg", to: "/coke-studio", href: `${SITE}/offerings/coke-studio`, text: "Explorá la magia de la música con Coke Studio Argentina. Descubrí lo último en festivales." },
];
const IMPACT = [
  { label: "Sustentabilidad", img: "nav-sust.webp", to: "/sustainability", href: `${SITE}/sustainability`, text: "Agua, envases y emisiones." },
  { label: "Social", img: "nav-social.webp", to: "/social", href: `${SITE}/social`, text: "Diversidad e inclusión: un entorno diverso y equitativo nos fortalece." },
  { label: "Aliados por el agua", img: "nav-aliados.webp", to: "/sustainability/aliados", href: `${SITE}/sustainability/aliados`, text: "Conocé más sobre esta iniciativa." },
];
const BUY = [
  { label: "Tienda online", href: SHOP, text: "Pedí online en tienda.coca-cola.com.ar.", icon: "cart" },
  { label: "Coca‑Cola en tu casa", href: "https://tienda.coca-cola.com.ar/benedictino?_q=benedictino&map=ft&utm_source=site&utm_medium=banner&utm_campaign=onexpexcelente", text: "Disponible solo en Córdoba.", icon: "home", tag: "Córdoba" },
  { label: "Tiendas", href: `${SITE}/offerings/links-a-tiendas`, text: "Jumbo, Disco, Vea y más.", icon: "pin" },
];

const ICONS = {
  cart: "M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6M10 21a1 1 0 1 0 0-.01M17 21a1 1 0 1 0 0-.01",
  home: "M4 11 12 4l8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z",
  pin: "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-.01",
};

// url() inside a CSS custom property resolves against the stylesheet, so hand it an absolute URL.
const logoUrl = () => new URL(asset("logo-cocacola.svg"), document.baseURI).href;

const Chevron = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Hover / focus / click dropdown. `wide` panels span the header (mega menu); the others hang from their button. */
function Dropdown({ wide, panelClass = "", children, panel }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const timer = useRef(null);
  // Small grace period so the pointer can travel from the button to the panel without it closing.
  const show = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const hideSoon = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 200);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (e.type === "keydown") {
        if (e.key !== "Escape") return;
        setOpen(false);
        // Return focus to the trigger when it was inside the panel.
        if (ref.current?.contains(document.activeElement)) ref.current.querySelector("button")?.focus();
      } else if (!ref.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);
  return (
    <li
      className={`nav__item${wide ? " nav__item--wide" : ""}${open ? " is-open" : ""}`}
      ref={ref}
      onMouseEnter={show}
      onMouseLeave={hideSoon}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      {children({ open, toggle: () => setOpen((v) => !v), show })}
      <div className={`nav__pop ${panelClass}`} hidden={!open}>
        {panel}
      </div>
    </li>
  );
}

/** Internal route when the item has `to`, otherwise a plain link to the official site. */
function MaybeLink({ it, className, children }) {
  return it.to ? (
    <Link className={className} to={it.to}>
      {children}
    </Link>
  ) : (
    <a className={className} href={it.href}>
      {children}
    </a>
  );
}

function MegaCards({ title, lead, items, allHref, allTo, allLabel }) {
  return (
    <>
      <div className="mega__head">
        <p className="mega__title">{title}</p>
        <p className="mega__lead">{lead}</p>
        {allTo ? (
          <Link className="mega__all" to={allTo}>
            {allLabel} <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <a className="mega__all" href={allHref}>
            {allLabel} <span aria-hidden="true">→</span>
          </a>
        )}
      </div>
      <ul className="mega__grid" style={{ "--n": items.length }}>
        {items.map((it, i) => (
          <li key={it.label} style={{ "--i": i }}>
            <MaybeLink className="mcard" it={it}>
              <span className="mcard__img">
                <img src={asset(it.img)} alt="" loading="lazy" />
              </span>
              <span className="mcard__tx">
                <b>{it.label}</b>
                <span>{it.text}</span>
              </span>
              <span className="mcard__go" aria-hidden="true">
                →
              </span>
            </MaybeLink>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Header() {
  const [sheet, setSheet] = useState(false);
  const { pathname } = useLocation();
  const burgerRef = useRef(null);
  const sheetRef = useRef(null);
  useEffect(() => setSheet(false), [pathname]);
  useEffect(() => {
    if (!sheet) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setSheet(false);
      burgerRef.current?.focus();
    };
    // The sheet only exists on small screens: close it if the viewport grows past that.
    const mq = window.matchMedia("(max-width: 900px)");
    const onMq = () => !mq.matches && setSheet(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sheetRef.current?.querySelector("a")?.focus();
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [sheet]);

  // With a mouse the menu already opened on hover, so a click must keep it open; keyboard and touch still toggle.
  const onTrigger = (toggle, show) => (e) => (window.matchMedia("(hover: hover)").matches && e.detail > 0 ? show() : toggle());
  const trigger = (label) => ({ open, toggle, show }) => (
    <button type="button" className="l nav__btn" aria-expanded={open} aria-haspopup="true" onClick={onTrigger(toggle, show)}>
      {label}
      <Chevron />
    </button>
  );

  return (
    <header className="nav">
      <Link to="/" aria-label="Coca-Cola Argentina, inicio" style={{ color: "inherit" }}>
        <span className="wm" role="img" aria-label="Coca-Cola" style={{ "--m": `url(${logoUrl()})` }} />
      </Link>

      <nav aria-label="Principal" className="nav__main">
        <ul>
          <li>
            <Link className="l" to="/brands" aria-current={pathname.startsWith("/brands") ? "page" : undefined}>
              Marcas
            </Link>
          </li>
          <Dropdown wide panelClass="mega" panel={<MegaCards title="Descubrí" lead="Campañas, momentos y música de Coca‑Cola Argentina." items={DISCOVER} allHref={SITE} allLabel="Ver todo en coca-cola.com" />}>
            {trigger("Descubrí")}
          </Dropdown>
          <Dropdown wide panelClass="mega mega--3" panel={<MegaCards title="Impacto" lead="Lo que hacemos por el agua, el planeta y las personas." items={IMPACT} allHref={`${SITE}/sustainability`} allTo="/sustainability" allLabel="Ver sustentabilidad" />}>
            {trigger("Impacto")}
          </Dropdown>
          <Dropdown
            panelClass="buy"
            panel={
              <ul className="buy__list">
                {BUY.map((b, i) => (
                  <li key={b.label} style={{ "--i": i }}>
                    <a className="bitem" href={b.href}>
                      <span className="bitem__ic" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="22" height="22">
                          <path d={ICONS[b.icon]} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="bitem__tx">
                        <b>
                          {b.label}
                          {b.tag && <i>{b.tag}</i>}
                        </b>
                        <span>{b.text}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            }
          >
            {({ open, toggle, show }) => (
              <span className="nav__split">
                <a className="btn btn--ink nav__buy" href={SHOP}>
                  Comprar
                </a>
                <button type="button" className="nav__more" aria-expanded={open} aria-haspopup="true" aria-label="Más opciones para comprar" onClick={onTrigger(toggle, show)}>
                  <Chevron />
                </button>
              </span>
            )}
          </Dropdown>
        </ul>
      </nav>

      <button type="button" className="nav__burger" ref={burgerRef} aria-expanded={sheet} aria-controls="nav-sheet" aria-label={sheet ? "Cerrar menú" : "Abrir menú"} onClick={() => setSheet((v) => !v)}>
        <span />
        <span />
      </button>

      <div id="nav-sheet" className="nav__sheet" ref={sheetRef} hidden={!sheet}>
        <Link to="/brands">Marcas</Link>
        {[
          ["Descubrí", DISCOVER],
          ["Impacto", IMPACT],
          ["Comprar", BUY],
        ].map(([title, items]) => (
          <div key={title}>
            <p>{title}</p>
            {items.map((it) => (
              <MaybeLink key={it.label} it={it}>
                {it.label}
              </MaybeLink>
            ))}
          </div>
        ))}
        <a className="btn btn--ink" href={SHOP}>
          Comprar
        </a>
      </div>
    </header>
  );
}
