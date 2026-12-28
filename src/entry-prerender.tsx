/* eslint-disable @typescript-eslint/no-explicit-any -- router match data is untyped at build time */
// Build-time only. Renders each page to plain HTML so search engines and AI
// tools can read the text without running JavaScript. Not loaded in the browser.
import React from "react";
import { renderToString } from "react-dom/server";
import { RouterProvider, createMemoryHistory } from "@tanstack/react-router";
import { getRouter } from "./router";

export type HeadTag =
  | { tag: "title"; children: string }
  | { tag: "meta"; attrs: Record<string, string> }
  | { tag: "link"; attrs: Record<string, string> }
  | { tag: "script"; attrs: Record<string, string>; children: string };

export async function render(
  url: string,
): Promise<{ html: string; head: HeadTag[]; status: number }> {
  const router = getRouter();
  router.update({
    ...router.options,
    history: createMemoryHistory({ initialEntries: [url] }),
  });
  await router.load();

  const matches = router.state.matches as any[];
  const notFound = matches.some((m) => m.globalNotFound || m.status === "notFound");

  // Same rule the router uses: the deepest route wins for title and for each
  // meta name/property; links and JSON-LD scripts are collected from all routes.
  let title: string | undefined;
  const seen = new Set<string>();
  const metas: HeadTag[] = [];
  for (let i = matches.length - 1; i >= 0; i--) {
    const list = (matches[i].meta ?? []) as any[];
    for (let j = list.length - 1; j >= 0; j--) {
      const m = list[j];
      if (!m) continue;
      if (m.title) {
        title ??= m.title;
        continue;
      }
      if (m.charSet) continue;
      const key = m.name ?? m.property;
      if (key) {
        if (seen.has(key)) continue;
        seen.add(key);
      }
      metas.unshift({ tag: "meta", attrs: m });
    }
  }

  const head: HeadTag[] = [];
  if (title) head.push({ tag: "title", children: title });
  head.push(...metas);

  // Only the deepest canonical link counts; the stylesheet link is already in the built page.
  const canonical = matches
    .flatMap((m) => (m.links ?? []) as any[])
    .filter((l) => l?.rel === "canonical")
    .pop();
  if (canonical) head.push({ tag: "link", attrs: canonical });

  for (const m of matches) {
    for (const s of (m.headScripts ?? []) as any[]) {
      if (s?.type === "application/ld+json" && typeof s.children === "string") {
        head.push({ tag: "script", attrs: { type: "application/ld+json" }, children: s.children });
      }
    }
  }

  const html = renderToString(<RouterProvider router={router} />);
  return { html, head, status: notFound ? 404 : 200 };
}

export { BLOG_POSTS } from "./data/blogsData";
export { SERVICE_PAGES } from "./data/servicePages";
