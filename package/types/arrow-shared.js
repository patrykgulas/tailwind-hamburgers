// Arrows keep the middle bar as the shaft. The animation runs in two phases so
// nothing is still settling when the head lands:
//   1. the outer bars slide onto the shaft while shrinking toward the tip;
//   2. they rotate into the arrowhead, pivoting around the center of the
//      shaft's rounded end cap.
// The head arms' tip-side ends turn square. Each one reaches half a bar height
// past the pivot, so the two arms cross at 90deg into a sharp mitered point
// that covers the shaft's round cap, instead of a blunt round joint.
// Width is animated instead of scaleX so the caps keep their round shape.
// `tip` is the end of the shaft the head sits on: "left" or "right".
const arrow = (tip) => {
  const sign = tip === "left" ? -1 : 1;
  const cap = "calc(var(--tham-h-bar) / 2)";
  const origin = tip === "left" ? `${cap} center` : `calc(100% - ${cap}) center`;
  // Right-pointing heads are anchored to the right edge so they shrink toward the tip.
  const anchor = tip === "left" ? {} : { left: "auto", right: 0 };
  const Tip = tip === "left" ? "Left" : "Right";
  const miter = { [`borderTop${Tip}Radius`]: 0, [`borderBottom${Tip}Radius`]: 0 };
  const head = "calc(var(--tham-w) * 0.55)";

  const slide = "0.14s ease";
  const turn = "0.2s cubic-bezier(0.25, 1, 0.5, 1)";
  const rest = (pos) =>
    `${pos} ${slide} 0.16s, width ${slide} 0.16s, border-radius ${slide} 0.16s, transform 0.16s ease-in`;
  const enter = (pos) =>
    `${pos} ${slide}, width ${slide}, border-radius ${slide}, transform ${turn} 0.14s`;

  return {
    "&.tham": {
      ".tham-inner": {
        "&::before": {
          ...anchor,
          transformOrigin: origin,
          transition: rest("top"),
        },
        "&::after": {
          ...anchor,
          transformOrigin: origin,
          transition: rest("bottom"),
        },
      },
      "&.tham-active": {
        ".tham-inner": {
          "&::before": {
            top: 0,
            width: head,
            ...miter,
            transform: `rotate(${sign * 45}deg)`,
            transition: enter("top"),
          },
          "&::after": {
            bottom: 0,
            width: head,
            ...miter,
            transform: `rotate(${sign * -45}deg)`,
            transition: enter("bottom"),
          },
        },
      },
    },
  };
};

module.exports = arrow;
