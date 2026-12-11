// The middle bar shrinks into its center while the outer bars meet and snap
// into an X with a slight spring overshoot.
const spring = "cubic-bezier(0.34, 1.56, 0.64, 1)";

const styles = () => ({
  "&.tham": {
    ".tham-inner": {
      transition: "padding 0.18s 0.1s ease",
      "&::before": {
        transition: `top 0.15s 0.2s ease, transform 0.3s ${spring}`,
      },
      "&::after": {
        transition: `bottom 0.15s 0.2s ease, transform 0.3s ${spring}`,
      },
    },
    "&.tham-active": {
      ".tham-inner": {
        padding: "0 50%",
        transition: "padding 0.18s ease",
        "&::before": {
          top: 0,
          transform: "rotate(45deg)",
          transition: `top 0.15s ease, transform 0.35s 0.12s ${spring}`,
        },
        "&::after": {
          bottom: 0,
          transform: "rotate(-45deg)",
          transition: `bottom 0.15s ease, transform 0.35s 0.12s ${spring}`,
        },
      },
    },
  },
});

module.exports = styles;
