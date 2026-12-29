import "../home.css";
import Selector from "../components/Selector.jsx";
import { HomeHero, HomeCards } from "../components/HomeHero.jsx";
import { Ribbon, Promos, Brands, Impact, Studio } from "../components/Sections.jsx";
import { PRODUCTS } from "../data/products.js";

const heading = (
  <h2 className="pick__title">
    Elegí
    <br />
    tu bebida
  </h2>
);

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeCards />
      <Selector products={PRODUCTS} heading={heading} brandTabs header={false} className="pick--flat" />
      <Ribbon />
      <Promos />
      <Brands />
      <Impact />
      <Studio />
    </>
  );
}
