import { Link } from "react-router-dom";
import { BRANDS, BRAND_LOGOS, SITE, asset } from "../data/products.js";
import { reduced } from "../hooks/useReveal.js";

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h13m-5-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Each brand wears its own colour on the black ribbon (all >= 4.5:1 on #0b0b0b).
const RIBBON_COLOR = {
  "coca-cola": "#ff3b3b",
  fanta: "#fc4d0f",
  sprite: "#3ddc84",
  powerade: "#4f8dff",
  smartwater: "#6ec6ff",
  ades: "#ffc233",
};

// Endless brand marquee. Only the first copy is reachable by keyboard / screen readers; the rest is decoration.
export function Ribbon() {
  return (
    <nav className="ribbon" aria-label="Nuestras marcas">
      <div className="ribbon__t">
        {[0, 1, 2, 3].flatMap((k) =>
          BRANDS.map((b) => (
            <Link
              key={`${k}-${b.id}`}
              to={`/brands/${b.id}`}
              className="ribbon__i"
              style={{ "--c": RIBBON_COLOR[b.id] }}
              tabIndex={k === 0 ? undefined : -1}
              aria-hidden={k === 0 ? undefined : "true"}
            >
              <span>{b.name}</span>
              <i aria-hidden="true" />
            </Link>
          ))
        )}
      </div>
    </nav>
  );
}

// Subtle 3D tilt that follows the pointer.
function tiltHandlers() {
  if (reduced()) return {};
  return {
    onPointerMove: (e) => {
      const c = e.currentTarget;
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      c.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
      c.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
    },
    onPointerLeave: (e) => {
      e.currentTarget.style.setProperty("--rx", "0deg");
      e.currentTarget.style.setProperty("--ry", "0deg");
    },
  };
}

export function Promos() {
  const bubbles = [
    { "--s": "26px", "--l": "8%", "--d": "9s", "--dl": "-2s", "--dx": "20px" },
    { "--s": "16px", "--l": "34%", "--d": "12s", "--dl": "-7s", "--dx": "-18px" },
    { "--s": "34px", "--l": "58%", "--d": "10s", "--dl": "-4s", "--dx": "24px" },
    { "--s": "20px", "--l": "86%", "--d": "13s", "--dl": "-9s", "--dx": "-14px" },
  ];
  return (
    <section className="sec promos2" aria-labelledby="h-promos">
      <div className="promos2__head">
        <h2 id="h-promos" data-reveal>
          Promociones
        </h2>
        <p className="lead" data-reveal>
          Primero lo que podés aprovechar hoy. Lo que ya terminó queda a la vista, pero atenuado.
        </p>
      </div>

      <div className="promos2__grid">
        <article className="promoA" data-reveal {...tiltHandlers()}>
          <svg className="promoA__ribbon" viewBox="0 0 600 440" preserveAspectRatio="none" aria-hidden="true">
            <path d="M470 0V440M492 0V440" stroke="#fff" strokeWidth="5" opacity=".28" />
            <path d="M-20 360 330 440M-20 392 250 440" stroke="#fff" strokeWidth="5" opacity=".22" />
          </svg>
          {bubbles.map((b, i) => (
            <span key={i} className="bub" aria-hidden="true" style={b} />
          ))}
          <div className="promoA__tx">
            <p className="promoA__kicker">Navidad</p>
            <h3>Promo Vasos</h3>
            <p>Coleccionalos y disfrutá las fiestas.</p>
            <a className="btn btn--white" href={`${SITE}/offerings/navidad/promo-vasos`}>
              Conseguí los tuyos
              <Arrow />
            </a>
          </div>
          <div className="promoA__img">
            <img src={asset("promo-vasos.jpg")} alt="Dos vasos Coca-Cola coleccionables sobre fondo rojo con moño" loading="lazy" />
          </div>
        </article>

        <article className="promoB" data-reveal {...tiltHandlers()}>
          <div className="promoB__img">
            <img src={asset("promo-regalo.png")} alt="Promoción El Regalo Más Esperado, ya finalizada" loading="lazy" />
          </div>
          <span className="promoB__stamp" aria-hidden="true">
            Finalizada
          </span>
          <div className="promoB__tx">
            <span className="sr-only">Promoción finalizada.</span>
            <h3>El Regalo Más Esperado</h3>
            <p>¡La promoción llegó a su fin! Pero todavía podés canjear tus premios y conocer a los ganadores del último sorteo.</p>
            <a className="btn btn--outline-w" href="https://elregalomasesperado.coca-cola.com">
              Conocé a los ganadores
              <Arrow />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

export function Brands() {
  return (
    <section className="sec" aria-labelledby="h-marcas">
      <h2 id="h-marcas" data-reveal>Nuestras marcas</h2>
      <div className="brands" style={{ marginBottom: 56 }}>
        {BRAND_LOGOS.map((b) => (
          <Link key={b.name} className="bt" data-reveal to={`/brands/${b.url.split("/").pop()}`}>
            <img src={b.src} alt="" loading="lazy" />
            <span>{b.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Impact() {
  const rows = [
    ["01", "Sustentabilidad", `${SITE}/sustainability`],
    ["02", "Social", `${SITE}/social`],
    ["03", "Aliados por el agua", `${SITE}/sustainability/aliados`],
  ];
  return (
    <section className="sec" aria-labelledby="h-imp" style={{ paddingTop: 60 }}>
      <h2 id="h-imp" data-reveal>Impacto</h2>
      <div className="impact">
        {rows.map(([n, t, href]) => (
          <a key={n} className="row" data-reveal href={href}>
            <b>{n}</b>
            <span className="t">{t}</span>
            <Arrow />
          </a>
        ))}
      </div>
    </section>
  );
}

export function Studio() {
  return (
    <section className="studio" aria-labelledby="h-st">
      <div className="out" aria-hidden="true">Coke Studio · Coke Studio · Coke Studio · Coke Studio · Coke Studio</div>
      <div className="studio__in">
        <img data-reveal src={asset("coke-studio.jpg")} alt="Baterista dentro de una esfera con el logo Coke Studio y Lollapalooza Argentina" loading="lazy" />
        <div data-reveal>
          <p style={{ fontWeight: 800, letterSpacing: ".12em", textTransform: "uppercase", fontSize: 14, color: "#ff8a8a", margin: 0 }}>
            Experiencia Coca‑Cola Argentina
          </p>
          <h2 id="h-st">Coke Studio</h2>
          <p>
            Te traemos lo mejor de la música.
            <br />
            Sesiones exclusivas, colaboraciones únicas y más.
          </p>
          <a className="btn btn--red" href={`${SITE}/offerings/coke-studio`}>Explorar</a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="ftr__wrap">
        <div className="ftr__cols">
          <div>
            <img src={asset("logo-white.svg")} alt="The Coca-Cola Company" />
            <ul>
              <li><a href="https://facebook.com/CocaColaCoAr/">Facebook</a></li>
              <li><a href="https://www.instagram.com/cocacolacoar/">Instagram</a></li>
              <li><a href="https://www.youtube.com/user/CocaColaCo">Youtube</a></li>
              <li><a href="https://www.linkedin.com/company/the-coca-cola-company">LinkedIn</a></li>
            </ul>
          </div>
          <div>
            <h4>Sobre Nosotros</h4>
            <ul>
              <li><a href="https://www.coca-colacompany.com/company">Nuestra Compañía</a></li>
              <li><a href={`${SITE}/media-center`}>Sala de Prensa</a></li>
              <li><a href="https://www.coca-colacompany.com/about-us/history">Nuestra historia</a></li>
              <li><a href="https://www.coca-colacompany.com/careers">Trabaja con nosotros</a></li>
            </ul>
          </div>
          <div>
            <h4>¿Necesitas Ayuda?</h4>
            <ul>
              <li><a href={`${SITE}/sitemap`}>Mapa del sitio</a></li>
              <li><a href={`${SITE}/about-us/contact-us`}>Contáctanos</a></li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li><a href={`${SITE}/legal/terms-of-service`}>Términos de Uso</a></li>
              <li><a href="#">Configuración de cookies</a></li>
              <li><a href="https://datatrust.coca-cola.com/xg/es#global-privacy-notices">Aviso de privacidad del consumidor</a></li>
              <li><a href="https://datatrust.coca-cola.com/xg/es#global-privacy-notices">Aviso de cookies</a></li>
            </ul>
          </div>
        </div>
        <div className="ftr__bottom">
          <span>© 2026 The Coca‑Cola Company. Todos los derechos reservados.</span>
          <span className="ftr__tag">Boceto de rediseño · no oficial</span>
        </div>
      </div>
    </footer>
  );
}
