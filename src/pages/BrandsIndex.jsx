import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import { BRANDS_INFO, CATEGORIES, PRODUCT_BY_ID } from "../data/catalog.js";
import { asset } from "../data/products.js";

// Accent colour per brand (taken from the brand's own pages/logos).
const ACCENT = { "coca-cola": "#ea0000", fanta: "#fc4d0f", sprite: "#067a38", schweppes: "#d4a600", ades: "#f58a1f", powerade: "#0a4fd6", smartwater: "#2ba8e0" };
const COUNT = Object.values(PRODUCT_BY_ID).reduce((acc, p) => ({ ...acc, [p.brand]: (acc[p.brand] || 0) + 1 }), {});
const SORTS = [
  { id: "default", label: "Orden original" },
  { id: "az", label: "Nombre A–Z" },
  { id: "za", label: "Nombre Z–A" },
];

export default function BrandsIndex() {
  const [cat, setCat] = useState("todas");
  const [sort, setSort] = useState("default");
  const tabsRef = useRef(null);

  const list = useMemo(() => {
    const base = CATEGORIES.find((c) => c.id === cat).brands.map((id) => BRANDS_INFO[id]);
    if (sort === "az") return [...base].sort((a, b) => a.name.localeCompare(b.name, "es"));
    if (sort === "za") return [...base].sort((a, b) => b.name.localeCompare(a.name, "es"));
    return base;
  }, [cat, sort]);

  // Arrow-key navigation between tabs (WAI-ARIA tabs pattern).
  const onTabKey = (e) => {
    const i = CATEGORIES.findIndex((c) => c.id === cat);
    const next = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? CATEGORIES.length - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const target = CATEGORIES[(next + CATEGORIES.length) % CATEGORIES.length];
    setCat(target.id);
    tabsRef.current?.querySelector(`[data-id="${target.id}"]`)?.focus();
  };

  return (
    <>
      <PageHero tone="red" crumbs={[{ label: "Coca‑Cola AR", to: "/" }, { label: "Nuestras marcas y productos" }]} title="Nuestras Marcas">
        <p className="lead lead--light">Elegí una categoría para filtrar las marcas y entrá a cada una para ver sus productos.</p>
      </PageHero>

      <section className="sec bidx" aria-label="Listado de marcas">
        <div className="bidx__bar">
          <div className="bidx__tabs" role="tablist" aria-label="Categorías de marcas" ref={tabsRef} onKeyDown={onTabKey}>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                id={`tab-${c.id}`}
                data-id={c.id}
                aria-selected={cat === c.id}
                aria-controls="brand-panel"
                tabIndex={cat === c.id ? 0 : -1}
                onClick={() => setCat(c.id)}
              >
                {c.label}
                <span className="bidx__n">{c.brands.length}</span>
              </button>
            ))}
          </div>
          <label className="bidx__sort">
            <span>Ordenar</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <p className="sr-only" aria-live="polite">
          Mostrando {list.length} {list.length === 1 ? "marca" : "marcas"}
        </p>

        <div id="brand-panel" role="tabpanel" aria-labelledby={`tab-${cat}`}>
        <ul className="bgrid" key={`${cat}-${sort}`}>
          {list.map((b, i) => (
            <li key={b.id} style={{ "--accent": ACCENT[b.id], "--i": i }}>
              <Link className="bcard" to={`/brands/${b.id}`}>
                <span className="bcard__logo">
                  <img src={asset(b.logo)} alt="" loading="lazy" />
                </span>
                <span className="bcard__name">{b.name}</span>
                <span className="bcard__meta">
                  {b.id === "schweppes" ? (
                    <span className="chip chip--age">Solo mayores de 18</span>
                  ) : (
                    <span>
                      {COUNT[b.id]} {COUNT[b.id] === 1 ? "producto" : "productos"}
                    </span>
                  )}
                  <span className="bcard__go" aria-hidden="true">
                    Ver marca{" "}
                    <svg width="16" height="16" viewBox="0 0 24 24" style={{ verticalAlign: "-2px" }} aria-hidden="true">
                      <path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">Ver la marca {b.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        </div>
      </section>
    </>
  );
}
