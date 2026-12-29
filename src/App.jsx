import { HashRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import BrandsIndex from "./pages/BrandsIndex.jsx";
import BrandRoute from "./pages/BrandRoute.jsx";
import Navidad from "./pages/Navidad.jsx";
import JuntosEnTodas from "./pages/JuntosEnTodas.jsx";
import Comidas from "./pages/Comidas.jsx";
import CokeStudio from "./pages/CokeStudio.jsx";
import Social from "./pages/Social.jsx";
import Aliados from "./pages/Aliados.jsx";
import Sustentabilidad from "./pages/Sustentabilidad.jsx";
import NotFound from "./pages/NotFound.jsx";

// HashRouter keeps the built site working from any folder or static host (no server rewrites needed).
// Paths mirror coca-cola.com/ar/es: /brands, /brands/coca-cola, /brands/ades/semillas/almendra ...
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="brands" element={<BrandsIndex />} />
          <Route path="brands/*" element={<BrandRoute />} />
          <Route path="navidad" element={<Navidad />} />
          <Route path="coca-cola-y-tus-comidas" element={<Comidas />} />
          <Route path="juntos-en-todas" element={<JuntosEnTodas />} />
          <Route path="coke-studio" element={<CokeStudio />} />
          <Route path="social" element={<Social />} />
          <Route path="sustainability" element={<Sustentabilidad />} />
          <Route path="sustainability/aliados" element={<Aliados />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
