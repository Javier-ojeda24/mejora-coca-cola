import { Link } from "react-router-dom";
import Header from "./Header.jsx";

/** Breadcrumb trail. Last item is the current page. */
export function Crumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Migas de pan">
      <ol>
        {items.map((c, i) => (
          <li key={c.label}>
            {c.to && i < items.length - 1 ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Compact themed hero used by pages that do not need the product selector (brand index, gate, 404). */
export default function PageHero({ tone = "red", palette: custom, crumbs, title, eyebrow, children }) {
  const palette = custom || { red: ["#ea0000", "#ffffff", "#ff4d4d"], dark: ["#121212", "#ffffff", "#ea0000"] }[tone];
  return (
    <section className="phero" style={{ "--bg": palette[0], "--ink": palette[1], "--glow": palette[2] }}>
      <Header />
      <span className="bub" aria-hidden="true" style={{ "--s": "22px", "--l": "12%", "--d": "11s", "--dl": "-3s", "--dx": "20px" }} />
      <span className="bub" aria-hidden="true" style={{ "--s": "34px", "--l": "78%", "--d": "14s", "--dl": "-8s", "--dx": "-30px" }} />
      <span className="bub" aria-hidden="true" style={{ "--s": "14px", "--l": "45%", "--d": "9s", "--dl": "-1s", "--dx": "10px" }} />
      <div className="phero__in">
        <Crumbs items={crumbs} />
        {eyebrow && <p className="phero__eyebrow">{eyebrow}</p>}
        <h1 className="phero__title">{title}</h1>
        {children}
      </div>
      <svg className="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 90V28C300 90 1140 90 1440 28V90Z" fill="#fff" />
      </svg>
    </section>
  );
}
