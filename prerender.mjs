// Puts the rendered app into build/index.html so crawlers that skip JavaScript see the content.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { render } from "./.ssr/entry-server.mjs";

const file = "build/index.html";
const empty = '<div id="root"></div>';
const html = readFileSync(file, "utf8");
if (!html.includes(empty)) throw new Error("prerender: empty #root not found in " + file);
writeFileSync(file, html.replace(empty, () => `<div id="root">${render()}</div>`));
rmSync(".ssr", { recursive: true });
