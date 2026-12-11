// The outer bars meet in the middle and spring upright into a plus, then the
// whole icon turns 45deg so the plus finishes as an X.
const spring = "cubic-bezier(0.34, 1.56, 0.64, 1)";
const ease = "cubic-bezier(0.65, 0, 0.35, 1)";

const styles = () => ({
  "&.tham": {
    ".tham-inner": {
      transition: `transform 0.2s ${ease}`,
      "&::before": {
        transition: `top 0.12s 0.35s ease, transform 0.25s 0.12s ease`,
      },
      "&::after": {
        transition: `bottom 0.12s 0.35s ease, transform 0.25s 0.12s ease`,
      },
    },
    "&.tham-active": {
      ".tham-inner": {
        transform: "rotate(45deg)",
        transition: `transform 0.25s 0.38s ${ease}`,
        "&::before": {
          top: 0,
          transform: "rotate(90deg)",
          transition: `top 0.12s ease, transform 0.3s 0.1s ${spring}`,
        },
        "&::after": {
          bottom: 0,
          transform: "rotate(-90deg)",
          transition: `bottom 0.12s ease, transform 0.3s 0.1s ${spring}`,
        },
      },
    },
  },
});

module.exports = styles;
