// Runs after `react-scripts build`. Writes real HTML for every page, so search
// engines and AI crawlers that don't run JavaScript can read the site.
const fs = require("fs");
const os = require("os");
const path = require("path");
const esbuild = require("esbuild");

const root = path.join(__dirname, "..");
const build = path.join(root, "build");
const assets = JSON.parse(fs.readFileSync(path.join(build, "asset-manifest.json"), "utf8")).files;

// Point asset imports at the hashed files the main build already produced.
const useBuiltAssets = {
  name: "use-built-assets",
  setup(b) {
    b.onLoad({ filter: /\.(png|jpe?g|svg|gif|webp|pdf)$/i }, (args) => {
      const url = assets[`static/media/${path.basename(args.path)}`];
      if (url) return { contents: `export default ${JSON.stringify(url)}`, loader: "js" };
      return { contents: fs.readFileSync(args.path), loader: "dataurl" }; // small images are inlined
    });
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

async function main() {
  const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "prerender-")), "app.cjs");
  await esbuild.build({
    stdin: {
      contents: `
        import React from "react";
        import { renderToString } from "react-dom/server";
        import { StaticRouter } from "react-router-dom";
        import App from "./App";
        export { PAGES, PERSON, SITE } from "./seo";
        export const render = (url) => renderToString(
          <React.StrictMode>
            <App Router={({ children }) => <StaticRouter location={url}>{children}</StaticRouter>} />
          </React.StrictMode>
        );`,
      resolveDir: path.join(root, "src"),
      loader: "jsx",
    },
    bundle: true,
    platform: "node",
    format: "cjs",
    outfile: out,
    loader: { ".js": "jsx" },
    define: { "process.env.NODE_ENV": '"production"' },
    plugins: [useBuiltAssets],
    logLevel: "error",
  });

  const { render, PAGES, PERSON, SITE } = require(out);
  const template = fs.readFileSync(path.join(build, "index.html"), "utf8");
  const swap = (html, find, value) => {
    if (!find.test(html)) throw new Error(`prerender: ${find} not found in index.html`);
    return html.replace(find, () => value);
  };

  for (const [route, page] of Object.entries(PAGES)) {
    const url = SITE + route;
    const body = render(route);
    if (!body.includes("<h1")) throw new Error(`prerender: ${route} rendered no content`);
    const jsonLd = JSON.stringify(PERSON).replace(/</g, "\\u003c");
    const head = [
      `<title>${esc(page.title)}</title>`,
      `<link rel="canonical" href="${url}"/>`,
      `<meta property="og:type" content="${route === "/" ? "profile" : "website"}"/>`,
      `<meta property="og:site_name" content="Yuhe (Alice) Hu"/>`,
      `<meta property="og:title" content="${esc(page.title)}"/>`,
      `<meta property="og:description" content="${esc(page.description)}"/>`,
      `<meta property="og:url" content="${url}"/>`,
      `<meta property="og:image" content="${SITE}/og.jpg"/>`,
      `<meta name="twitter:card" content="summary"/>`,
      route === "/" ? `<script type="application/ld+json">${jsonLd}</script>` : "",
    ].join("");

    let html = swap(template, /<title>[^<]*<\/title>/, head);
    html = swap(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(page.description)}"/>`);
    html = swap(html, /<div id="root"><\/div>/, `<div id="root" data-path="${route}">${body}</div>`);

    const file = path.join(build, route, "index.html");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
  }

  const urls = Object.keys(PAGES).filter((r) => PAGES[r].index);
  fs.writeFileSync(
    path.join(build, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((r) => `  <url><loc>${SITE}${r}</loc></url>`).join("\n")}\n</urlset>\n`
  );
  console.log(`Prerendered ${Object.keys(PAGES).length} pages.`);
}

main().catch((e) => { console.error(e); process.exit(1); });
