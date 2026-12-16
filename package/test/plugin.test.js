// Compiles the plugin with Tailwind CSS v4 and compares the CSS for every
// public class with test/__snapshots__/plugin.css.
// After an intended change: npm test -- --update (or UPDATE_SNAPSHOTS=1).
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { compile } = require("tailwindcss");
const plugin = require("..");
const types = require("../types");
const sizes = require("../sizes");
const { speeds } = require("../speed");

const SNAPSHOT = path.join(__dirname, "__snapshots__", "plugin.css");
const update =
  process.env.UPDATE_SNAPSHOTS === "1" || process.argv.includes("--update");

const build = async (candidates) => {
  const compiler = await compile('@plugin "tailwind-hamburgers";\n@tailwind utilities;', {
    base: __dirname,
    loadModule: async (id, base) => ({ module: plugin, base, path: id }),
    loadStylesheet: async () => {
      throw new Error("unexpected stylesheet import");
    },
  });
  return compiler.build(candidates);
};

const classes = [
  "tham",
  "tham-active",
  ...Object.keys(types).map((t) => `tham-e-${t}`),
  ...Object.keys(sizes).map((s) => `tham-w-${s}`),
  "tham-w-[13]",
  "tham-w-[42px]",
  "tham-w-[2.5rem]",
  "tham-w-[var(--menu-size)]",
  ...Object.keys(speeds).map((s) => `tham-speed-${s}`),
  "tham-speed-[1.7]",
];

test("CSS output matches the snapshot", async () => {
  // Drop the banner so a Tailwind upgrade alone does not fail the test.
  const css = (await build(classes)).replace(/^\/\*! tailwindcss .*\*\/\n/, "");
  if (update || !fs.existsSync(SNAPSHOT)) {
    fs.mkdirSync(path.dirname(SNAPSHOT), { recursive: true });
    fs.writeFileSync(SNAPSHOT, css);
    return;
  }
  assert.equal(css, fs.readFileSync(SNAPSHOT, "utf8").replace(/\r\n/g, "\n"));
});

test("every effect, size and speed generates CSS", async () => {
  for (const name of classes.filter((c) => c !== "tham-active")) {
    const css = await build([name]);
    const selector = `.${name.replace(/[[\].()-]/g, (c) => (c === "-" ? c : `\\${c}`))}`;
    assert.ok(css.includes(selector), `${name} produced no rule`);
  }
});

test("unknown values generate nothing", async () => {
  for (const name of ["tham-e-arrow-turn", "tham-e-nope", "tham-w-13", "tham-speed-300"]) {
    const css = await build([name]);
    assert.ok(!css.includes(`.${name}`), `${name} should not produce a rule`);
  }
});

test("transition times are scaled by --tham-speed", async () => {
  const css = await build(Object.keys(types).map((t) => `tham-e-${t}`));
  assert.doesNotMatch(
    css.replace(/cubic-bezier\([^)]*\)/g, ""),
    /transition[^;]*\b\d*\.?\d+m?s\b/,
    "found a transition time that is not a multiple of --tham-t"
  );
});

test("README and package README are in sync", () => {
  const root = path.join(__dirname, "..", "..", "README.md");
  if (!fs.existsSync(root)) return; // installed from npm, no repo around it
  const norm = (f) => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");
  assert.equal(norm(path.join(__dirname, "..", "README.md")), norm(root));
});
