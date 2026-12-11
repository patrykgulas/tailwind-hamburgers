const plugin = require("tailwindcss/plugin");
const baseStyles = require("./base");
const types = require("./types");
const sizes = require("./sizes");
const { speeds, withSpeed, toSpeed } = require("./speed");

// Resolves a tham-w value to a CSS width:
// - named sizes (tham-w-10) and plain numbers in brackets (tham-w-[13]) are
//   Tailwind spacing units, 4px each;
// - anything else in brackets (tham-w-[42px], tham-w-[2.5rem],
//   tham-w-[var(--menu-size)]) is used as the width as-is.
const toWidth = (value) => {
  if (sizes[value]) return sizes[value];
  if (/^\d+(\.\d+)?$/.test(value)) return `${Number(value) * 4}px`;
  return value || null;
};

module.exports = plugin(function ({ addComponents, matchComponents }) {
  addComponents(withSpeed(baseStyles()));

  matchComponents(
    {
      "tham-e": (value) => {
        if (!types[value]) return null;
        return withSpeed(types[value]());
      },
    },
    {
      values: Object.keys(types).reduce((acc, key) => {
        return { ...acc, [key]: key }
      }, {})
    }
  );

  matchComponents(
    {
      "tham-w": (value) => {
        const width = toWidth(value);
        if (!width) return null;
        // Everything else is derived from --tham-w in base.js.
        return { "--tham-w": width };
      },
    },
    { values: Object.keys(sizes).reduce((acc, key) => ({ ...acc, [key]: key }), {}) }
  );

  matchComponents(
    {
      "tham-speed": (value) => {
        const speed = toSpeed(value);
        if (!speed) return null;
        return { "--tham-speed": speed };
      },
    },
    { values: Object.keys(speeds).reduce((acc, key) => ({ ...acc, [key]: key }), {}) }
  );
});
