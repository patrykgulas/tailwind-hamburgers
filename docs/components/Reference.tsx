import classNames from "classnames";
import { useState } from "react";

// Every public class, rendered as plain HTML tables so search engines and AI
// tools that read the page (rather than run it) can find them. Keep in sync
// with package/README.md and public/llms.txt.

// Class names are written out in full so Tailwind's scanner generates them.
const effects = [
  ["tham-e-squeeze", "The middle bar shrinks away and the outer bars spring into an X"],
  ["tham-e-slider", "The middle bar slides out to the right and the outer bars cross"],
  ["tham-e-spin", "The bars form an X during a half turn"],
  ["tham-e-arrow", "The bars fold into an arrow pointing left"],
  ["tham-e-arrow-alt", "The bars fold into an arrow pointing right"],
  ["tham-e-cross", "The outer bars spring into a plus that turns into an X"],
  ["tham-e-stagger", "Bars of decreasing width even out and form an X"],
  ["tham-e-scissors", "The outer bars close like scissor blades"],
  ["tham-e-turn", "A quarter turn into vertical bars, then they collapse into an X"],
];

const structure = [
  ["tham", "The button or wrapper. Takes the effect, size and speed classes."],
  ["tham-box", "Inner box that holds the bars."],
  ["tham-inner", "The bars. Color them with any bg-* class, like bg-sky-300."],
  ["tham-active", "Toggle on the tham element to animate open and closed."],
];

const sizes = [4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => [
  `tham-w-${n}`,
  `${n * 4}px × ${(n * 4 * 5) / 8}px`,
]);
const arbitrarySizes = [
  ["tham-w-[13]", "52px (plain numbers are Tailwind spacing units)"],
  ["tham-w-[42px]", "42px"],
  ["tham-w-[2.5rem]", "2.5rem"],
  ["tham-w-[var(--menu-size)]", "The value of --menu-size"],
  ["--tham-w", "Custom property you can set on tham or any ancestor"],
];

const speeds = [
  ["tham-speed-50", "Half speed"],
  ["tham-speed-75", "0.75×"],
  ["tham-speed-100", "Default"],
  ["tham-speed-125", "1.25×"],
  ["tham-speed-150", "1.5×"],
  ["tham-speed-200", "Twice as fast"],
  ["tham-speed-[1.7]", "Any multiplier"],
  ["--tham-speed", "Custom property, for example on :root to change every hamburger"],
];

const EffectPreview = ({ className }: { className: string }) => {
  const [active, setActive] = useState(false);
  return (
    <button
      type="button"
      aria-label={`Preview ${className}`}
      aria-pressed={active}
      onClick={() => setActive((a) => !a)}
      className="flex size-12 shrink-0 items-center justify-center rounded-md focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-300/50"
    >
      <span className={classNames("tham tham-w-6", className, active && "tham-active")}>
        <span className="tham-box">
          <span className="tham-inner bg-sky-300" />
        </span>
      </span>
    </button>
  );
};

const Table = ({
  caption,
  head,
  rows,
  preview,
}: {
  caption: string;
  head: [string, string];
  rows: string[][];
  preview?: boolean;
}) => (
  <div className="min-w-0 overflow-x-auto rounded-xl border border-line bg-panel">
    <table className="w-full text-left text-[15px]">
      <caption className="border-b border-line px-5 py-3 text-left font-semibold text-white">
        {caption}
      </caption>
      <thead className="sr-only">
        <tr>
          {preview && <th scope="col">Preview</th>}
          <th scope="col">{head[0]}</th>
          <th scope="col">{head[1]}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, description]) => (
          <tr key={name} className="border-t border-line first:border-t-0">
            {preview && (
              <td className="w-0 py-0 pl-2">
                <EffectPreview className={name} />
              </td>
            )}
            <th
              scope="row"
              className={classNames(
                "py-3 pr-4 align-top font-mono text-[13px] font-normal whitespace-nowrap text-sky-300 sm:text-sm",
                preview ? "pl-0 align-middle" : "pl-5"
              )}
            >
              <code>{name}</code>
            </th>
            <td
              className={classNames(
                "py-3 pr-5 text-soft",
                preview ? "align-middle" : "align-top"
              )}
            >
              {description}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const Reference = () => (
  <section
    id="reference"
    aria-labelledby="reference-title"
    className="scroll-mt-8 border-t border-line bg-page px-6 py-16 lg:py-24"
  >
    <div className="mx-auto flex max-w-[1240px] flex-col gap-6 lg:gap-12">
      <div className="flex flex-col gap-3">
        <h2
          id="reference-title"
          className="font-display text-[28px] font-medium text-white lg:text-[35px]"
        >
          Class reference
        </h2>
        <p className="max-w-[720px] text-[15px] leading-[1.55] text-soft lg:text-base">
          Every class the plugin adds. Effect, size and speed classes go on
          the <code className="font-mono text-code-fg">tham</code> element.
          Tailwind only generates classes it finds in your source, so write
          them out in full.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <Table caption="Structure" head={["Class", "Role"]} rows={structure} />
          <Table
            caption="Effects (tap to preview)"
            head={["Class", "Animation"]}
            rows={effects}
            preview
          />
        </div>
        <div className="flex flex-col gap-6">
          <Table caption="Sizes" head={["Class", "Width × height"]} rows={sizes} />
          <Table
            caption="Arbitrary sizes"
            head={["Class", "Width"]}
            rows={arbitrarySizes}
          />
          <Table caption="Speed" head={["Class", "Speed"]} rows={speeds} />
        </div>
      </div>
    </div>
  </section>
);
