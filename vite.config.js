import { defineConfig, runnerImport } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import react from "@vitejs/plugin-react";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { policies, calendly } from "./src/legal.js";
import { specialties } from "./src/services.js";

import { localSlug, localPage, serviceAreas } from "./src/locationData.js";
import { information } from "./src/information.js";
const pageServices = { ...specialties, [localSlug]: localPage };

const origin = "https://thhryve.com/";
const social = origin + "thryve-fashion.jpg";
const descriptions = {
  "": "Thryve is a creative marketing agency serving fashion brands in Delhi and Noida. Explore collection launches, paid social, ecommerce conversion and retention.",
  privacy:
    "How Thryve uses website and booking information, how long it is kept and how to contact us in India with a privacy request.",
  cookies:
    "Manage Calendly permission on Thryve and learn how necessary storage, cookies and third-party scheduling work.",
  terms:
    "Terms for using Thryve’s fashion marketing website, including booking meetings, campaign examples and creative rights.",
  cancellations:
    "How to reschedule a call with Thryve, request changes to an agency project or ask about a refund under your service agreement.",
  accessibility:
    "Keyboard navigation, reduced motion controls and alternative contact methods for Thryve’s fashion marketing site.",
  404: "This page could not be found. Return to Thryve to explore fashion marketing services.",
};
const url = (slug) => origin + (slug ? slug + "/" : "");
const esc = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
function metadata(slug) {
  const service = pageServices[slug],
    info = information[slug],
    policy = policies[slug],
    missing = slug === "404";
  const name =
    service?.title ||
    info?.title ||
    policy ||
    (missing ? "Page not found" : "Online Fashion Marketing Agency in India");
  const title = info ? info.title : name + " — Thryve";
  const description = service?.summary || info?.summary || descriptions[slug];
  const org = { "@id": origin + "#organization" };
  const site = { "@id": origin + "#website" };
  const services = Object.entries(pageServices).map(([id, data]) => ({
    "@type": "Service",
    "@id": url(id) + "#service",
    name: data.heading,
    description: data.summary,
    serviceType: data.name,
    url: url(id),
    provider: org,
    areaServed: serviceAreas,
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: origin + "contact/",
    },
  }));
  const graph = [
    {
      ...org,
      "@type": "Organization",
      name: "Thryve",
      areaServed: serviceAreas,
      url: origin,
      logo: origin + "mark.svg",
      image: social,
      email: "info@thhryve.com",
      telephone: "+918002261848",
      address: { "@type": "PostalAddress", addressCountry: "IN" },
      description: descriptions[""] + " Services are delivered entirely online.",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer enquiries",
        email: "info@thhryve.com",
        telephone: "+918002261848",
        url: origin + "contact/",
        availableLanguage: "English",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Fashion marketing services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@id": s["@id"] },
        })),
      },
    },
    {
      ...site,
      "@type": "WebSite",
      name: "Thryve",
      url: origin,
      inLanguage: "en",
      publisher: org,
    },
    ...services,
    {
      "@type": slug === "about" ? "AboutPage" : slug === "contact" ? "ContactPage" : "WebPage",
      "@id": url(slug) + "#webpage",
      url: url(slug),
      name: title,
      description,
      isPartOf: site,
      inLanguage: "en",
      publisher: org,
      ...(service
        ? { mainEntity: { "@id": url(slug) + "#service" } }
        : !slug || info
          ? { about: org }
          : {}),
      ...(slug
        ? {
            breadcrumb: {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Thryve",
                  item: origin,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: service?.heading || info?.heading || policy,
                  item: url(slug),
                },
              ],
            },
          }
        : {}),
    },
  ];
  return [
    "<title>" + esc(title) + "</title>",
    '<meta name="description" content="' + esc(description) + '">',
    '<meta name="theme-color" content="#f5f5f7">',
    '<link rel="preload" as="font" type="font/woff2" crossorigin href="/InterTight-Variable.woff2">',
    ...(missing
      ? ['<meta name="robots" content="noindex, follow">']
      : [
          '<link rel="canonical" href="' + url(slug) + '">',
          '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">',
          ...Object.entries({
            type: "website",
            site_name: "Thryve",
            title,
            description,
            url: url(slug),
            image: social,
            "image:width": "1200",
            "image:height": "630",
            "image:type": "image/jpeg",
            "image:alt":
              "Thryve fashion marketing studio with three editorial campaign posters",
          }).map(
            ([k, v]) =>
              '<meta property="og:' + k + '" content="' + esc(v) + '">',
          ),
          ...Object.entries({
            card: "summary_large_image",
            title,
            description,
            image: social,
            "image:alt": "Thryve fashion campaign posters",
          }).map(
            ([k, v]) =>
              '<meta name="twitter:' + k + '" content="' + esc(v) + '">',
          ),
          '<script type="application/ld+json">' +
            JSON.stringify({
              "@context": "https://schema.org",
              "@graph": graph,
            }).replaceAll("<", "\\u003c") +
            "</script>",
        ]),
  ].join("\n    ");
}

function staticPages() {
  return {
    name: "thryve-static-pages",
    async writeBundle({ dir }) {
      const {
        module: { Site },
      } = await runnerImport("./src/main.jsx", { configFile: false });
      const html = readFileSync(join(dir, "index.html"), "utf8");
      const routes = [
        "",
        ...Object.keys(pageServices),
        ...Object.keys(policies),
        ...Object.keys(information),
      ];
      for (const slug of [...routes, "404"]) {
        const missing = slug === "404";
        const folder = missing ? dir : join(dir, slug);
        mkdirSync(folder, { recursive: true });
        const content = renderToString(createElement(Site, { slug }));
        const fallback =
          !policies[slug] && !missing
            ? '<noscript><div class="static-contact"><a href="' +
              calendly +
              '" rel="noreferrer">Book a call with Thryve ↗</a></div></noscript>'
            : "";
        const page = html
          .replace(/<title>.*?<\/title>/, () => metadata(slug))
          .replace(/<div class="brand-load".*?<\/div>/, (m) => (slug ? "" : m))
          .replace(
            '<div id="root"></div>',
            () =>
              fallback +
              '<div id="root" data-page="' +
              slug +
              '">' +
              content +
              "</div>",
          );
        writeFileSync(join(folder, missing ? "404.html" : "index.html"), page);
      }
      const sitemap = routes
        .map((slug) => "<url><loc>" + url(slug) + "</loc></url>")
        .join("\n");
      writeFileSync(
        join(dir, "sitemap.xml"),
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          sitemap +
          "\n</urlset>\n",
      );
      writeFileSync(
        join(dir, "robots.txt"),
        "User-agent: *\nAllow: /\nDisallow: /source/\n\nSitemap: " +
          origin +
          "sitemap.xml\n",
      );
    },
  };
}
export default defineConfig({
  server: {
    allowedHosts: [
      "903924886e588191994f8b4d23b21798--3000--preview.chatgpt.site",
    ],
  },
  plugins: [react(), staticPages()],
});
