import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";

export default function NotFound() {
  return (
    <PageHero tone="red" crumbs={[{ label: "Coca‑Cola AR", to: "/" }, { label: "Página no encontrada" }]} title="No encontramos esa página">
      <p className="lead lead--light">La dirección que buscás no existe o todavía no la rehicimos en este boceto.</p>
      <p style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
        <Link className="btn btn--ink" to="/brands">Ver todas las marcas</Link>
        <Link className="btn btn--line" to="/">Ir al inicio</Link>
      </p>
    </PageHero>
  );
}
