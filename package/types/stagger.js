// Bars start at decreasing widths (100%, 70%, 45%), even out, then form an X.
const styles = () => ({
  "&.tham": {
    ".tham-inner": {
      width: "calc(var(--tham-w) * 0.7)",
      transition: "width 0.2s ease, padding 0.18s 0.15s ease",
      "&::before": {
        transition: "top 0.12s 0.15s ease, transform 0.2s ease",
      },
      "&::after": {
        width: "calc(var(--tham-w) * 0.45)",
        transition: "width 0.2s ease, bottom 0.12s 0.15s ease, transform 0.2s ease",
      },
    },
    "&.tham-active": {
      ".tham-inner": {
        width: "var(--tham-w)",
        padding: "0 50%",
        transition: "width 0.2s ease, padding 0.18s 0.1s ease",
        "&::before": {
          top: 0,
          transform: "rotate(45deg)",
          transition: "top 0.12s 0.1s ease, transform 0.25s 0.2s ease-out",
        },
        "&::after": {
          width: "var(--tham-w)",
          bottom: 0,
          transform: "rotate(-45deg)",
          transition:
            "width 0.2s ease, bottom 0.12s 0.1s ease, transform 0.25s 0.2s ease-out",
        },
      },
    },
  },
});

module.exports = styles;
