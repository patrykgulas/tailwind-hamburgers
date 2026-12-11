// The whole icon makes a quarter turn into three vertical bars, then the
// middle bar shrinks away and the outer bars collapse into an X.
// The outer bars rotate ±45deg on top of the 90deg turn, landing on 135deg and
// 45deg: the same diagonals as the other effects' X.
const ease = "cubic-bezier(0.65, 0, 0.35, 1)";

const styles = () => ({
  "&.tham": {
    ".tham-inner": {
      transition: `transform 0.25s 0.2s ${ease}, padding 0.12s 0.1s ease`,
      "&::before": {
        transition: "top 0.12s 0.05s ease, transform 0.15s ease",
      },
      "&::after": {
        transition: "bottom 0.12s 0.05s ease, transform 0.15s ease",
      },
    },
    "&.tham-active": {
      ".tham-inner": {
        transform: "rotate(90deg)",
        padding: "0 50%",
        transition: `transform 0.25s ${ease}, padding 0.12s 0.22s ease`,
        "&::before": {
          top: 0,
          transform: "rotate(45deg)",
          transition: "top 0.12s 0.25s ease, transform 0.18s 0.32s ease-out",
        },
        "&::after": {
          bottom: 0,
          transform: "rotate(-45deg)",
          transition: "bottom 0.12s 0.25s ease, transform 0.18s 0.32s ease-out",
        },
      },
    },
  },
});

module.exports = styles;
