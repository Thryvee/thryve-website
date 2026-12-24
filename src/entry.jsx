import "./styles.css";
import "lenis/dist/lenis.css";
import "./scenes.css";
import "./campaign.css";
import "./closing.css";
import "./legal.css";
import "./finish.css";
import { createRoot, hydrateRoot } from "react-dom/client";
import { Site } from "./main";
import { setup } from "./motion";

const root = document.getElementById("root");
const slug = window.location.pathname
  .replace(/\/index\.html$/, "/")
  .replace(/^\/|\/$/g, "");
const loader = document.querySelector(".brand-load");
if (loader && (slug || location.hash)) loader.remove();
else if (loader) {
  const ready = () => {
    loader.classList.add("ready");
    setTimeout(() => loader.remove(), 840);
  };
  const images = [...root.querySelectorAll(".orbit img")].slice(0, 9);
  const limit = new Promise((resolve) => setTimeout(resolve, 1700));
  Promise.race([
    limit,
    Promise.allSettled(images.map((img) => img.decode?.())),
  ]).then(ready);
}
const site = <Site slug={slug} setup={setup} />;
if (root.dataset.page === slug || root.dataset.page === "404")
  hydrateRoot(root, site);
else createRoot(root).render(site);
