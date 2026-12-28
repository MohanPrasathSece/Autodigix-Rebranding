// Runs after `vite build`. Writes one HTML file per page into dist/ with the
// page's text and its own title, description, canonical and JSON-LD already in
// the HTML, so crawlers that don't run JavaScript can read it.
// The browser still loads the same React app, which then takes over the page.
import { build } from "vite";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrOut = path.join(root, "node_modules", ".prerender");

// Pages to prerender. Service pages and blog posts are added from
// src/data/servicePages.ts and src/data/blogsData.ts.
const STATIC_ROUTES = [
  "/",
  "/services",
  "/about",
  "/contact",
  "/courses",
  "/portfolio",
  "/partnerships",
  "/careers",
  "/blogs",
  "/webinar",
  "/privacy",
];

const escapeHtml = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function tagToHtml(t) {
  if (t.tag === "title") return `<title>${escapeHtml(t.children)}</title>`;
  const attrs = Object.entries(t.attrs)
    .filter(([, v]) => v !== undefined && v !== null)
    .map(([k, v]) => `${k === "charSet" ? "charset" : k}="${escapeHtml(v)}"`)
    .join(" ");
  if (t.tag === "script") return `<script ${attrs}>${t.children.replace(/</g, "\\u003c")}</script>`;
  return `<${t.tag} ${attrs} />`;
}

// Remove the head tags that each page sets for itself, so the page's own values are used.
function stripPageHead(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(
      /<meta\s+name="(description|keywords|robots|author|geo\.region|geo\.placename|language)"[\s\S]*?\/?>\s*/gi,
      "",
    )
    .replace(/<meta\s+(property|name)="(og:[^"]+|twitter:[^"]+)"[\s\S]*?\/?>\s*/gi, "")
    .replace(/<link\s+rel="canonical"[\s\S]*?\/?>\s*/gi, "")
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, "");
}

async function main() {
  await build({
    root,
    logLevel: "warn",
    build: {
      ssr: path.join(root, "src/entry-prerender.tsx"),
      outDir: ssrOut,
      emptyOutDir: true,
      copyPublicDir: false,
      rollupOptions: { output: { format: "es", entryFileNames: "entry-prerender.mjs" } },
    },
    ssr: { noExternal: true },
  });

  // Browser-only globals some components touch while rendering.
  globalThis.window ??= undefined;

  const { render, BLOG_POSTS, SERVICE_PAGES } = await import(
    pathToFileURL(path.join(ssrOut, "entry-prerender.mjs")).href
  );

  const template = await fs.readFile(path.join(dist, "index.html"), "utf8");
  // Keep the plain app page for any address that isn't prerendered (404s, redirects).
  await fs.writeFile(path.join(dist, "app-shell.html"), template);

  const routes = [
    ...STATIC_ROUTES,
    ...SERVICE_PAGES.map((s) => `/services/${s.slug}`),
    ...BLOG_POSTS.map((p) => `/blogs/${p.slug}`),
  ];
  const base = stripPageHead(template);
  let ok = 0;
  const failed = [];

  for (const route of routes) {
    try {
      const { html, head, status } = await render(route);
      if (status !== 200 || !html) throw new Error(`status ${status}`);
      const page = base
        .replace("</head>", `    ${head.map(tagToHtml).join("\n    ")}\n  </head>`)
        .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
      const file = route === "/" ? "index.html" : `${route.slice(1)}.html`;
      const out = path.join(dist, file);
      await fs.mkdir(path.dirname(out), { recursive: true });
      await fs.writeFile(out, page);
      ok++;
      console.log(`prerendered ${route} -> dist/${file}`);
    } catch (err) {
      // A page that can't be prerendered still works as before (served by app-shell.html).
      failed.push(route);
      console.warn(`skipped ${route}: ${err?.message ?? err}`);
    }
  }

  await fs.rm(ssrOut, { recursive: true, force: true });
  console.log(
    `prerender: ${ok} pages written${failed.length ? `, skipped ${failed.join(", ")}` : ""}`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
