/**
 * Builds a portable static version of NOVA into `out/`.
 *
 * 1. Runs `next build` with NOVA_STATIC_EXPORT=true (see next.config.ts).
 * 2. Rewrites absolute asset URLs to relative ones, so the folder can be opened
 *    from any host or sub-path (GitHub Pages, a shared drive, a CDN folder…).
 *
 * Usage: npm run build:static
 */
import { spawnSync } from "node:child_process";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
const PLACEHOLDER = "/__NOVA_BASE__";

const result = spawnSync("npx", ["next", "build"], {
  stdio: "inherit",
  shell: process.platform === "win32",
  env: { ...process.env, NOVA_STATIC_EXPORT: "true", NEXT_TELEMETRY_DISABLED: "1" },
});
if (result.status !== 0) process.exit(result.status ?? 1);

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

let changed = 0;
for (const file of walk(OUT)) {
  if (!/\.(html|js|css|txt|json)$/.test(file)) continue;
  const original = readFileSync(file, "utf8");
  let text = original;

  if (file.endsWith(".css")) {
    // CSS urls resolve against the stylesheet itself (out/_next/static/chunks/*.css)
    const depth = relative(OUT, file).split(sep).length - 1;
    const up = "../".repeat(depth);
    text = text.replaceAll(`${PLACEHOLDER}/`, up);
  } else {
    // HTML, JS and RSC payloads resolve against the page (out/index.html)
    text = text.replaceAll(`${PLACEHOLDER}/`, "./");
    text = text.replace(/(["'(=])\/images\//g, "$1./images/");
    text = text.replace(/(["'(=])\/icon\.svg/g, "$1./icon.svg");
  }

  if (text !== original) {
    writeFileSync(file, text);
    changed++;
  }
}
console.log(`\n✓ Static export ready in ./${OUT} (${changed} files made path-independent)`);
