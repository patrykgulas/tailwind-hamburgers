// Generates the favicon, touch icon and social preview image in public/.
// Run from docs/: node scripts/generate-icons.mjs
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const out = (name) => fileURLToPath(new URL(`../public/${name}`, import.meta.url));

const page = "#0f172a";
const sky = "#7dd3fc";

// Three bars on a rounded tile, the same proportions as the plugin
// (bar thickness and gap are width / 8).
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="${page}"/>
  <g fill="${sky}">
    <rect x="14" y="19" width="36" height="4.5" rx="2.25"/>
    <rect x="14" y="29.75" width="36" height="4.5" rx="2.25"/>
    <rect x="14" y="40.5" width="36" height="4.5" rx="2.25"/>
  </g>
</svg>
`;

// A row of icons: closed, then the end states of a few effects.
const bars = (x, y, w, shape, color) => {
  const h = w / 8;
  const r = h / 2;
  const cx = x + w / 2;
  const cy = y + (w * 5) / 16;
  const bar = (dy, extra = "") =>
    `<rect x="${x}" y="${cy + dy - h / 2}" width="${w}" height="${h}" rx="${r}" fill="${color}" ${extra}/>`;
  const gap = h * 2;
  if (shape === "closed") return bar(-gap) + bar(0) + bar(gap);
  if (shape === "x")
    return (
      bar(0, `transform="rotate(45 ${cx} ${cy})"`) +
      bar(0, `transform="rotate(-45 ${cx} ${cy})"`)
    );
  if (shape === "arrow") {
    const s = `transform="translate(${x} ${cy}) scale(0.6 1) translate(${-x} ${-cy})"`;
    return (
      `<g transform="rotate(-40 ${x + h} ${cy - h / 4})">${bar(0, s)}</g>` +
      bar(0) +
      `<g transform="rotate(40 ${x + h} ${cy + h / 4})">${bar(0, s)}</g>`
    );
  }
  if (shape === "stagger")
    return (
      `<rect x="${x}" y="${cy - gap - h / 2}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>` +
      `<rect x="${x}" y="${cy - h / 2}" width="${w * 0.75}" height="${h}" rx="${r}" fill="${color}"/>` +
      `<rect x="${x}" y="${cy + gap - h / 2}" width="${w * 0.5}" height="${h}" rx="${r}" fill="${color}"/>`
    );
  return "";
};

const tiles = [
  ["closed", "#7dd3fc"],
  ["x", "#a5b4fc"],
  ["arrow", "#f9a8d4"],
  ["stagger", "#fcd34d"],
];

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="0.78" cy="0.52" r="0.6">
      <stop offset="0" stop-color="#203862"/>
      <stop offset="1" stop-color="${page}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="title" x1="0" x2="1">
      <stop offset="0" stop-color="#D4DEFF"/>
      <stop offset="1" stop-color="${sky}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="${page}"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g font-family="Segoe UI, Helvetica, Arial, sans-serif">
    <text x="80" y="150" font-size="30" fill="${sky}" font-family="Consolas, Menlo, monospace">npm i tailwind-hamburgers</text>
    <text x="80" y="250" font-size="76" font-weight="600" fill="url(#title)" letter-spacing="-2">Tailwind hamburger</text>
    <text x="80" y="335" font-size="76" font-weight="600" fill="${sky}" letter-spacing="-2">menus.</text>
    <text x="80" y="400" font-size="30" fill="#a6b6ce">Lightweight, zero-dependency, animated</text>
    <text x="80" y="440" font-size="30" fill="#a6b6ce">hamburger menus built on top of Tailwind CSS.</text>
  </g>
  <rect x="830" y="150" width="290" height="260" rx="36" fill="#152238" stroke="#29364c"/>
  ${bars(890, 226.9, 170, "closed", sky)}
  ${tiles
    .map(([shape, color], i) => {
      const x = 80 + i * 150;
      return `<rect x="${x}" y="484" width="120" height="96" rx="18" fill="#152238" stroke="#29364c"/>${bars(x + 32, 514.5, 56, shape, color)}`;
    })
    .join("\n  ")}
</svg>
`;

writeFileSync(out("icon.svg"), icon);
await sharp(Buffer.from(icon)).resize(180, 180).png().toFile(out("apple-touch-icon.png"));
await sharp(Buffer.from(icon)).resize(32, 32).png().toFile(out("favicon-32.png"));
await sharp(Buffer.from(og)).png().toFile(out("og.png"));
console.log("Wrote icon.svg, apple-touch-icon.png, favicon-32.png, og.png");
