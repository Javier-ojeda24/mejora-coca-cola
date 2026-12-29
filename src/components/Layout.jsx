import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Footer } from "./Sections.jsx";
import useReveal from "../hooks/useReveal.js";

// Shared shell for every page: skip link, main landmark, footer, scroll-to-top and reveal-on-scroll per route.
export default function Layout() {
  const { pathname } = useLocation();
  useReveal(pathname);
  useEffect(() => {
    window.scrollTo(0, 0);
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [pathname]);
  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>
        Saltar al contenido
      </a>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
