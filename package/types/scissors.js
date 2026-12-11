// The outer bars swing around their left ends like scissor blades while those
// ends slide inward, closing into a centered X. The middle bar slides out to
// the right.
//
// Rotating a bar 45deg around its left end moves its center to
// (w/2 * cos45, ±w/2 * sin45) from that end. The translate puts the center back
// at the icon's middle: x = w/2 * (1 - cos45) ≈ w * 0.1464, and y cancels both
// the swing (w * 0.3536) and the bar's resting offset (spacing + bar height).
const ease = "cubic-bezier(0.65, 0, 0.35, 1)";
const dx = "calc(var(--tham-w) * 0.1464)";
const offset = "(var(--tham-spacing) + var(--tham-h-bar))";
const swing = "var(--tham-w) * 0.3536";

const styles = () => ({
  "&.tham": {
    ".tham-inner": {
      transition: "padding 0.2s 0.15s ease",
      "&::before": {
        transformOrigin: "left center",
        transform: "translate(0, 0) rotate(0deg)",
        transition: `transform 0.3s ${ease}`,
      },
      "&::after": {
        transformOrigin: "left center",
        transform: "translate(0, 0) rotate(0deg)",
        transition: `transform 0.3s ${ease}`,
      },
    },
    "&.tham-active": {
      ".tham-inner": {
        paddingLeft: "100%",
        transition: "padding 0.2s ease",
        "&::before": {
          transform: `translate(${dx}, calc(${offset} - ${swing})) rotate(45deg)`,
          transition: `transform 0.35s 0.05s ${ease}`,
        },
        "&::after": {
          transform: `translate(${dx}, calc(${swing} - ${offset})) rotate(-45deg)`,
          transition: `transform 0.35s 0.05s ${ease}`,
        },
      },
    },
  },
});

module.exports = styles;
