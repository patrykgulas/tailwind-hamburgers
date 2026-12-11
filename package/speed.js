// Animation speed. Every duration and delay the plugin emits is rewritten as a
// multiple of --tham-t, which base.js sets on .tham to 1s / --tham-speed
// (default 1). So 2 is twice as fast and 0.5 is half speed, with each phase
// keeping its timing relative to the others.

// Named speeds are percentages of the default, like Tailwind's scale-*.
const speeds = {
  50: "0.5",
  75: "0.75",
  100: "1",
  125: "1.25",
  150: "1.5",
  200: "2",
};

// A time is a number followed by s or ms that isn't part of another token,
// so the numbers inside cubic-bezier(...) are left alone.
const TIME = /(?<![\w.-])(\d*\.\d+|\d+)(ms|s)(?![\w-])/g;
const TIMED = new Set(["transition", "transitionDuration", "transitionDelay"]);

// 0.15s → calc(var(--tham-t)*.15); 75ms → calc(var(--tham-t)*.075).
const scaleTime = (value) =>
  value.replace(TIME, (_, n, unit) => {
    const seconds = unit === "ms" ? Number(n) / 1000 : Number(n);
    return `calc(var(--tham-t)*${String(seconds).replace(/^0\./, ".")})`;
  });

// Walks a CSS-in-JS style object and rewrites every transition time in it.
const withSpeed = (styles) =>
  Object.fromEntries(
    Object.entries(styles).map(([key, value]) => {
      if (value && typeof value === "object") return [key, withSpeed(value)];
      if (TIMED.has(key) && typeof value === "string") return [key, scaleTime(value)];
      return [key, value];
    })
  );

// tham-speed-150 → 1.5; tham-speed-[1.7] → 1.7 (a raw multiplier).
const toSpeed = (value) => speeds[value] || value || null;

module.exports = { speeds, withSpeed, toSpeed };
