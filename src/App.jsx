import { HashRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import BrandsIndex from "./pages/BrandsIndex.jsx";
import BrandRoute from "./pages/BrandRoute.jsx";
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
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
