import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Selector from "../components/Selector.jsx";
import PageHero, { Crumbs } from "../components/PageHero.jsx";
import { Banner, BackLink, Campaigns, Carousel, ProductGrid, Recycle, Social, SubNav } from "../components/BrandParts.jsx";
import { BRANDS_INFO, PAGES } from "../data/catalog.js";
import { SITE, asset } from "../data/products.js";
import NotFound from "./NotFound.jsx";

const crumbsFor = (page) => [
  { label: "Coca‑Cola AR", to: "/" },
  { label: "Nuestras marcas y productos", to: "/brands" },
  { label: page.crumb },
];

/** Hero shared by "brand" and "hub" pages: the product selector scoped to this brand. */
function BrandHero({ page, path }) {
  const brand = BRANDS_INFO[page.brand];
  const long = page.h1.length > 26;
  const heading = (
    <div className="bhead">
      <Crumbs items={crumbsFor(page)} />
      <span className="bhead__logo">
        <img src={asset(brand.logo)} alt={`Logo ${brand.name}`} />
      </span>
      {page.eyebrow && <p className="phero__eyebrow">{page.eyebrow}</p>}
      <h1 className={`pick__title${long ? " pick__title--long" : ""}`}>{page.h1}</h1>
      {page.lead && <p className="lead lead--light">{page.lead}</p>}
    </div>
  );
  return (
    <Selector
      key={path}
      className="pick--brand"
      products={page.products}
      heading={heading}
      label={`Productos de ${brand.name}`}
      waveFill="#ffffff"
      ctaLabel={page.hubOnly ? "Ver productos" : "Comprar ahora"}
      ctaHref={page.shop}
    />
  );
}

function BrandPage({ page, path }) {
  const brand = BRANDS_INFO[page.brand];
  return (
    <>
      <BrandHero page={page} path={path} />
      {page.subnav && <SubNav items={page.subnav} current={path} />}
      {page.heroImg && <Banner img={page.heroImg} alt={page.h1} />}
      {page.ended && (
        <Campaigns items={[{ ...page.ended, ended: true }]} />
      )}
      {page.campaigns && <Campaigns items={page.campaigns} />}
      {page.carousel && (
        <section className="sec" style={{ paddingTop: 56 }}>
          <Carousel slides={page.carousel} label={`Novedades de ${brand.name}`} />
        </section>
      )}
      {page.explore && (
        <Campaigns
          items={[
            {
              title: page.explore.title,
              text: page.explore.text,
              cta: page.explore.cta,
              to: page.explore.to,
              img: page.explore.img || "b-sprite-3.webp",
              alt: page.explore.alt || "",
            },
          ]}
        />
      )}
      {page.productsTitle && <ProductGrid id="h-prod" title={page.productsTitle} products={page.products} />}
      {page.sourceNote && <p className="srcnote">{page.sourceNote}</p>}
      {page.recycle && <Recycle r={page.recycle} />}
      {page.teaser && (
        <Campaigns items={[{ ...page.teaser, kicker: undefined }]} />
      )}
      <Social links={brand.social} />
    </>
  );
}

function HubPage({ page, path }) {
  const brand = BRANDS_INFO[page.brand];
  return (
    <>
      {page.hero === false ? null : <BrandHero page={{ ...page, hubOnly: false }} path={path} />}
      {page.heroImg && <Banner img={page.heroImg} alt={page.h1} />}
      <section className="sec" aria-labelledby="h-hub">
        <h2 id="h-hub" data-reveal>
          Productos
        </h2>
        <div className="hub">
          {page.cards.map((c) => (
            <Link key={c.to} className={`hubcard${c.product ? " hubcard--prod" : ""}`} to={`/brands/${c.to}`} data-reveal>
              <span className="hubcard__img">
                <img src={asset(c.img)} alt={c.alt} loading="lazy" />
              </span>
              <span className="hubcard__tx">
                <b>{c.label}</b>
                {c.text && <span>{c.text}</span>}
                <span className="btn btn--red">{c.cta || `Ver ${c.label}`}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
      <BackLink back={page.back} />
      <Social links={brand.social} />
    </>
  );
}

function LinePage({ page, path }) {
  const brand = BRANDS_INFO[page.brand];
  const first = page.products[0];
  return (
    <>
      <PageHero palette={[first.bg, first.ink, first.glow]} crumbs={crumbsFor(page)} title={page.h1}>
        <span className="bhead__logo" style={{ marginTop: 6 }}>
          <img src={asset(brand.logo)} alt={`Logo ${brand.name}`} />
        </span>
      </PageHero>
      {page.subnav && <SubNav items={page.subnav} current={path} />}
      {page.note && (
        <section className="sec" style={{ paddingTop: 48 }}>
          <div className="note" data-reveal>
            <h2>{page.note.title}</h2>
            <p>{page.note.text}</p>
          </div>
        </section>
      )}
      <ProductGrid id="h-line" title={page.products.length > 1 ? "Productos" : "Producto"} products={page.products} />
      <BackLink back={page.back} />
      <Social links={brand.social} />
    </>
  );
}

const MONTHS = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

/**
 * Schweppes sits behind an age gate on the official site ("prohibida su venta a menores de 18 años").
 * This replica keeps the gate and does not reproduce any Schweppes content.
 */
function AgeGate({ page }) {
  const [passed, setPassed] = useState(() => {
    try {
      return sessionStorage.getItem("age-ok") === "1";
    } catch {
      return false;
    }
  });
  const [d, setD] = useState("");
  const [m, setM] = useState("");
  const [y, setY] = useState("");
  const [state, setState] = useState("idle"); // idle | invalid | denied | ok
  const thisYear = new Date().getFullYear();

  const submit = (e) => {
    e.preventDefault();
    const day = +d, month = +m, year = +y;
    const dt = new Date(year, month - 1, day);
    if (!day || !month || !year || dt.getFullYear() !== year || dt.getMonth() !== month - 1 || dt.getDate() !== day || dt > new Date()) {
      setState("invalid");
      return;
    }
    const now = new Date();
    let age = now.getFullYear() - year;
    if (now < new Date(now.getFullYear(), month - 1, day)) age -= 1;
    if (age >= 18) {
      try {
        sessionStorage.setItem("age-ok", "1");
      } catch {
        /* private mode: the gate simply asks again next time */
      }
      setPassed(true);
    } else {
      setState("denied");
    }
  };

  if (passed) return <BrandPage page={page.content} path="schweppes" />;

  return (
    <PageHero tone="dark" crumbs={[{ label: "Coca‑Cola AR", to: "/" }, { label: "Nuestras marcas y productos", to: "/brands" }, { label: "Schweppes" }]} title="Schweppes">
      <div className="gate" data-reveal>
        <span className="bhead__logo">
          <img src={asset(BRANDS_INFO.schweppes.logo)} alt="Logo de Schweppes" />
        </span>
        {state === "denied" ? (
          <div role="alert">
            <h2>No podés acceder a este contenido</h2>
            <p>Tome con moderación, prohibida su venta a menores de 18 años.</p>
            <Link className="btn btn--line" to="/brands">
              Volver a las marcas
            </Link>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <p className="gate__warn">Tome con moderación, prohibida su venta a menores de 18 años.</p>
            <h2>Para acceder al contenido, por favor introduzca su fecha de nacimiento</h2>
            <fieldset>
              <legend className="sr-only">Fecha de nacimiento</legend>
              <label>
                <span>Día</span>
                <select value={d} onChange={(e) => setD(e.target.value)} required>
                  <option value="">DD</option>
                  {Array.from({ length: 31 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>{String(i + 1).padStart(2, "0")}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Mes</span>
                <select value={m} onChange={(e) => setM(e.target.value)} required>
                  <option value="">MM</option>
                  {MONTHS.map((mo, i) => (
                    <option key={mo} value={i + 1}>{mo}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Año</span>
                <select value={y} onChange={(e) => setY(e.target.value)} required>
                  <option value="">YYYY</option>
                  {Array.from({ length: 100 }, (_, i) => thisYear - i).map((yy) => (
                    <option key={yy} value={yy}>{yy}</option>
                  ))}
                </select>
              </label>
            </fieldset>
            {state === "invalid" && (
              <p className="gate__err" role="alert">
                Completá una fecha válida.
              </p>
            )}
            <button className="btn btn--red" type="submit">
              Confirmar
            </button>
            <p className="gate__foot">¡Tome con responsabilidad!</p>
          </form>
        )}
      </div>
    </PageHero>
  );
}

export default function BrandRoute() {
  const params = useParams();
  const path = (params["*"] || "").replace(/\/+$/, "");
  const page = PAGES[path];
  if (!page) return <NotFound />;
  switch (page.type) {
    case "brand":
      return <BrandPage page={page} path={path} />;
    case "hub":
      return <HubPage page={page} path={path} />;
    case "line":
      return <LinePage page={page} path={path} />;
    case "gate":
      return <AgeGate page={page} />;
    default:
      return <NotFound />;
  }
}
