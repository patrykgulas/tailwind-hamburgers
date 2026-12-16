// Every public class, rendered as plain HTML tables so search engines and AI
// tools that read the page (rather than run it) can find them. Keep in sync
// with package/README.md and public/llms.txt.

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
  `${n * 4}px`,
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

type Group = {
  title: string;
  intro: string;
  head: [string, string];
  rows: string[][];
};

const groups: Group[] = [
  {
    title: "Structure",
    intro: "The markup every hamburger needs.",
    head: ["Class", "Role"],
    rows: structure,
  },
  {
    title: "Effects",
    intro: "Pick one and put it on the tham element.",
    head: ["Class", "Animation"],
    rows: effects,
  },
  {
    title: "Size",
    intro: "Height is width × 5/8. Bar thickness and the gap between bars are width / 8.",
    head: ["Class", "Width"],
    rows: [...sizes, ...arbitrarySizes],
  },
  {
    title: "Speed",
    intro: "Every duration and delay scales together, so each step keeps its timing.",
    head: ["Class", "Speed"],
    rows: speeds,
  },
];

const Table = ({ title, head, rows }: Group) => (
  <div className="overflow-hidden rounded-xl border border-line bg-panel">
    <table className="w-full text-left text-[15px]">
      <caption className="sr-only">{title}</caption>
      <thead className="hidden border-b border-line bg-panel-inset text-xs font-semibold text-muted sm:table-header-group">
        <tr>
          <th scope="col" className="py-2.5 pr-4 pl-5 font-semibold sm:w-[300px]">
            {head[0]}
          </th>
          <th scope="col" className="py-2.5 pr-5 font-semibold">
            {head[1]}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, description]) => (
          <tr
            key={name}
            className="block border-t border-line px-5 py-3 first:border-t-0 sm:table-row sm:p-0"
          >
            <th
              scope="row"
              className="block align-top font-mono text-[13px] font-normal text-sky-300 sm:table-cell sm:py-3 sm:pr-4 sm:pl-5 sm:text-sm sm:whitespace-nowrap"
            >
              <code className="break-all sm:break-normal">{name}</code>
            </th>
            <td className="mt-1 block align-top text-soft sm:mt-0 sm:table-cell sm:py-3 sm:pr-5">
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

      <div className="flex flex-col gap-10 lg:gap-12">
        {groups.map((group) => (
          <div key={group.title} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h3 className="text-[17px] font-semibold text-white lg:text-[19px]">
                {group.title}
              </h3>
              <p className="text-[15px] leading-[1.55] text-soft">{group.intro}</p>
            </div>
            <Table {...group} />
          </div>
        ))}
      </div>
    </div>
  </section>
);
