// The middle bar shrinks into its center and the whole icon makes a half turn
// while the outer bars cross into an X.
const ease = "cubic-bezier(0.65, 0, 0.35, 1)";

const styles = () => ({
  "&.tham": {
    ".tham-inner": {
      transition: `transform 0.35s ${ease}, padding 0.15s 0.3s ease`,
      "&::before": {
        transition: "top 0.12s 0.3s ease, transform 0.2s 0.1s ease",
      },
      "&::after": {
        transition: "bottom 0.12s 0.3s ease, transform 0.2s 0.1s ease",
      },
    },
    "&.tham-active": {
      ".tham-inner": {
        padding: "0 50%",
        transform: "rotate(180deg)",
        transition: `transform 0.4s 0.1s ${ease}, padding 0.15s ease`,
        "&::before": {
          top: 0,
          transform: "rotate(45deg)",
          transition: "top 0.12s ease, transform 0.25s 0.12s ease",
        },
        "&::after": {
          bottom: 0,
          transform: "rotate(-45deg)",
          transition: "bottom 0.12s ease, transform 0.25s 0.12s ease",
        },
      },
    },
  },
});

module.exports = styles;
