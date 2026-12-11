import classNames from "classnames";
import { useState } from "react";
import { CodeLine, CodeLines, linesToText, tone, useCopy } from "./Code";
import { CheckIcon, CopyIcon } from "./icons";

type Tab = {
  /** Full label, and an optional shorter one for small screens. */
  label: string;
  shortLabel?: string;
  lines: CodeLine[];
  prompt?: string;
};

type Step = {
  title: string;
  description: React.ReactNode;
  tabs: Tab[];
};

const install = (cmd: string): CodeLine[] => [
  [[`${cmd} `], ["tailwind-hamburgers", tone.accent]],
];

const steps: Step[] = [
  {
    title: "Install the package",
    description:
      "Add tailwind-hamburgers to your project from npm. It has no dependencies of its own.",
    tabs: [
      { label: "npm", prompt: "$", lines: install("npm install") },
      { label: "yarn", prompt: "$", lines: install("yarn add") },
      { label: "pnpm", prompt: "$", lines: install("pnpm add") },
    ],
  },
  {
    title: "Register the plugin",
    description:
      "On Tailwind v4, load it from your CSS with @plugin. On v3, add it to the plugins array in tailwind.config.js.",
    tabs: [
      {
        label: "v4 · app.css",
        lines: [
          [["@import ", tone.keyword], ['"tailwindcss"', tone.string], [";"]],
          [["@plugin ", tone.keyword], ['"tailwind-hamburgers"', tone.string], [";"]],
        ],
      },
      {
        label: "v3 · tailwind.config.js",
        shortLabel: "v3 · config.js",
        lines: [
          [["module", tone.keyword], ["."], ["exports", tone.keyword], [" = {"]],
          [["  plugins", tone.attr], [": [require("], ['"tailwind-hamburgers"', tone.string], [")],"]],
          [["};"]],
        ],
      },
    ],
  },
  {
    title: "Add the markup and toggle it",
    description:
      "Put tham on the wrapper, choose an effect with tham-e-* and a size from tham-w-4 to tham-w-12, and color the bars with any bg-* class on tham-inner. Then toggle tham-active on click to animate it open and closed.",
    tabs: [
      {
        label: "index.html",
        lines: [
          [["<button "], ["class=", tone.attr], ['"tham tham-e-squeeze tham-w-6"', tone.accent], [' aria-label="Menu">']],
          [["  <span "], ["class=", tone.attr], ['"tham-box"', tone.string], [">"]],
          [["    <span "], ["class=", tone.attr], ['"tham-inner bg-sky-300"', tone.accent], ["></span>"]],
          [["  </span>"]],
          [["</button>"]],
        ],
      },
      {
        label: "menu.js",
        lines: [
          [["const ", tone.keyword], ["button = document."], ["querySelector", tone.accent], ["("], ['".tham"', tone.string], [");"]],
          [[""]],
          [["button."], ["addEventListener", tone.accent], ["("], ['"click"', tone.string], [", () => {"]],
          [["  button.classList."], ["toggle", tone.accent], ["("], ['"tham-active"', tone.string], [");"]],
          [["});"]],
        ],
      },
    ],
  },
];

const CodeCard = ({ tabs }: { tabs: Tab[] }) => {
  const [index, setIndex] = useState(0);
  const { copied, copy } = useCopy();
  const tab = tabs[index];

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-line bg-code">
      <div className="flex items-center justify-between border-b border-line px-2">
        <div role="tablist" className="flex">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              type="button"
              role="tab"
              aria-selected={i === index}
              onClick={() => setIndex(i)}
              className={classNames(
                "-mb-px border-b-2 px-3 py-[11px] font-mono text-[13px] whitespace-nowrap transition-colors focus:outline-hidden focus-visible:bg-white/5",
                i === index
                  ? "border-sky-300 text-white"
                  : "border-transparent text-muted hover:text-soft"
              )}
            >
              {t.shortLabel ? (
                <>
                  <span className="sm:hidden">{t.shortLabel}</span>
                  <span className="max-sm:hidden">{t.label}</span>
                </>
              ) : (
                t.label
              )}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label={copied ? "Copied" : "Copy code"}
          onClick={() => copy(linesToText(tab.lines))}
          className="rounded-md p-2 text-soft transition-colors hover:text-white focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-300/50"
        >
          {copied ? (
            <CheckIcon className="size-4 text-sky-300" />
          ) : (
            <CopyIcon className="size-4" />
          )}
        </button>
      </div>
      <CodeLines
        lines={tab.lines}
        prompt={tab.prompt}
        className="px-5 py-[18px] text-[13px] leading-[1.2] sm:text-sm"
        gutterClassName="gap-x-[18px] gap-y-[7px]"
      />
    </div>
  );
};

export const GettingStarted = () => (
  <section
    id="getting-started"
    className="scroll-mt-8 bg-page px-6 py-16 lg:py-24"
  >
    <div className="mx-auto flex max-w-[1240px] flex-col gap-6 lg:gap-12">
      <div className="flex flex-col gap-3">
        <h2 className="font-display text-[28px] font-medium text-white lg:text-[35px]">
          Getting started
        </h2>
        <p className="text-base text-soft lg:text-lg">
          Three steps from install to an animated menu. Works with Tailwind CSS
          v3 and v4.
        </p>
      </div>

      <ol className="flex flex-col">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className={classNames(
              "grid gap-4 py-5 lg:grid-cols-[500px_minmax(0,1fr)] lg:gap-16 lg:py-8",
              i > 0 && "lg:border-t lg:border-line"
            )}
          >
            <div className="grid grid-cols-[32px_1fr] content-start gap-x-3 gap-y-3 lg:gap-x-5">
              <span className="flex size-8 items-center justify-center rounded-full border border-sky-300/35 bg-sky-300/10 font-mono text-sm font-semibold text-sky-300">
                {i + 1}
              </span>
              <h3 className="self-center text-[17px] font-semibold text-white lg:self-start lg:pt-1 lg:text-[19px]">
                {step.title}
              </h3>
              <p className="col-span-2 text-[15px] leading-[1.55] text-soft lg:col-span-1 lg:col-start-2 lg:-mt-1 lg:text-base">
                {step.description}
              </p>
            </div>
            <CodeCard tabs={step.tabs} />
          </li>
        ))}
      </ol>
    </div>
  </section>
);
