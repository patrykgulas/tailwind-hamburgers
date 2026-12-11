// Sizing lives here once, driven by --tham-w: a tham-w-* class (or any
// ancestor) only sets --tham-w, and bar thickness and the gap between bars
// (both width / 8) and every dimension below follow from it.
const color = "#000";
const bar = "var(--tham-h-bar)";
const offset = "calc((var(--tham-spacing) + var(--tham-h-bar)) * -1)";

const part = {
  position: "absolute",
  display: "block",
  // Pin to the left edge so bars don't follow the content box when a variant
  // animates the middle bar's padding.
  left: 0,
  width: "var(--tham-w)",
  height: bar,
  // Fully round ends at any size.
  borderRadius: `calc(${bar} / 2)`,
};

const baseStyles = () => ({
  ".tham": {
    "--tham-h-bar": "calc(var(--tham-w) / 8)",
    "--tham-spacing": "calc(var(--tham-w) / 8)",
    // One second, scaled by --tham-speed. Every effect's times are multiples
    // of it (see speed.js).
    "--tham-t": "calc(1s / var(--tham-speed, 1))",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "var(--tham-w)",
    height: "calc(var(--tham-w) * 5 / 8)",
    cursor: "pointer",
    transition: "opacity .15s linear",
    "&:hover": {
      opacity: 0.7,
    },
  },
  ".tham-box": {
    position: "relative",
    display: "inline-block",
    width: "var(--tham-w)",
    height: "calc(var(--tham-w) * 5 / 8)",
  },
  ".tham-inner": {
    top: "50%",
    marginTop: `calc(${bar} / -2)`,
    backgroundColor: color,
    // The middle bar is painted only inside its content box, so variants can
    // retract it by animating padding while ::before/::after keep inheriting
    // its background color (and any bg-* class set on .tham-inner).
    boxSizing: "border-box",
    backgroundClip: "content-box",
    ...part,
    "&::before": {
      content: '""',
      backgroundColor: "inherit",
      top: offset,
      ...part,
    },
    "&::after": {
      content: '""',
      backgroundColor: "inherit",
      bottom: offset,
      ...part,
    },
  },
});

module.exports = baseStyles;
