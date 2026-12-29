import Selector from "../components/Selector.jsx";
import { Ribbon, Promos, Brands, Impact, Studio } from "../components/Sections.jsx";
import { PRODUCTS } from "../data/products.js";

const heading = (
  <h1 className="pick__title">
    Elegí
    <br />
    tu bebida
  </h1>
);

export default function Home() {
  return (
    <>
      <Selector products={PRODUCTS} heading={heading} brandTabs />
      <Ribbon />
      <Promos />
      <Brands />
      <Impact />
      <Studio />
    </>
  );
}
