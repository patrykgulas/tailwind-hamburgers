// The middle bar slides out to the right, then the outer bars cross.
const styles = () => ({
  "&.tham": {
    ".tham-inner": {
      transition: "padding 0.2s 0.15s ease",
      "&::before": {
        transition: "top 0.12s 0.12s ease, transform 0.18s ease",
      },
      "&::after": {
        transition: "bottom 0.12s 0.12s ease, transform 0.18s ease",
      },
    },
    "&.tham-active": {
      ".tham-inner": {
        paddingLeft: "100%",
        transition: "padding 0.2s ease",
        "&::before": {
          top: 0,
          transform: "rotate(45deg)",
          transition: "top 0.12s 0.08s ease, transform 0.2s 0.2s ease-out",
        },
        "&::after": {
          bottom: 0,
          transform: "rotate(-45deg)",
          transition: "bottom 0.12s 0.08s ease, transform 0.2s 0.2s ease-out",
        },
      },
    },
  },
});

module.exports = styles;
