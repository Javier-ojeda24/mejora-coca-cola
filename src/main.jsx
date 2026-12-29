import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "@fontsource-variable/figtree/wght.css";
import "./styles.css";
import "./navidad.css";
import "./juntos.css";
import "./comidas.css";
import "./cokestudio.css";
import "./social.css";
import "./aliados.css";
import "./sustentabilidad.css";

// Enables the [data-reveal] hidden state in the stylesheet (content stays visible without JS).
document.documentElement.classList.add("js");

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
