import classNames from "classnames";
import { useState } from "react";
import { CodeLine, CodeLines, linesToText, tone, useCopy } from "./Code";
import { CheckIcon, CopyIcon } from "./icons";

// Class names are written out in full so Tailwind's scanner generates them.
export const effects = [
  { name: "Squeeze", value: "squeeze", className: "tham-e-squeeze" },
  { name: "Slider", value: "slider", className: "tham-e-slider" },
  { name: "Spin", value: "spin", className: "tham-e-spin" },
  { name: "Arrow", value: "arrow", className: "tham-e-arrow" },
  { name: "Arrow Alt", value: "arrow-alt", className: "tham-e-arrow-alt" },
  { name: "Cross", value: "cross", className: "tham-e-cross" },
  { name: "Stagger", value: "stagger", className: "tham-e-stagger" },
  { name: "Scissors", value: "scissors", className: "tham-e-scissors" },
  { name: "Turn", value: "turn", className: "tham-e-turn" },
];

const colors = [
  { name: "sky-300", bg: "bg-sky-300", ring: "ring-sky-300" },
  { name: "indigo-300", bg: "bg-indigo-300", ring: "ring-indigo-300" },
  { name: "pink-300", bg: "bg-pink-300", ring: "ring-pink-300" },
  { name: "amber-300", bg: "bg-amber-300", ring: "ring-amber-300" },
  { name: "emerald-300", bg: "bg-emerald-300", ring: "ring-emerald-300" },
  { name: "red-400", bg: "bg-red-400", ring: "ring-red-400" },
  { name: "white", bg: "bg-white", ring: "ring-white" },
];

const sizeClasses: Record<number, string> = {
  4: "tham-w-4",
  5: "tham-w-5",
  6: "tham-w-6",
  7: "tham-w-7",
  8: "tham-w-8",
  9: "tham-w-9",
  10: "tham-w-10",
  11: "tham-w-11",
  12: "tham-w-12",
};
const MIN_SIZE = 4;
const MAX_SIZE = 12;

function buildCode(effect: string, size: number, color: string) {
  const classes = `tham-e-${effect} tham-w-${size}`;
  const wide: CodeLine[] = [
    [["<button "], ["class=", tone.attr], ['"tham '], [classes, tone.accent], ['" aria-label="Menu">']],
    [["  <span "], ["class=", tone.attr], ['"tham-box">']],
    [["    <span "], ["class=", tone.attr], ['"tham-inner '], [`bg-${color}`, tone.accent], ['"></span>']],
    [["  </span>"]],
    [["</button>"]],
  ];
  const compact: CodeLine[] = [
    [['<button aria-label="Menu"']],
    [['  class="'], [`tham ${classes}`, tone.accent], ['">']],
    [['  <span class="tham-box">']],
    [['    <span class="'], [`tham-inner bg-${color}`, tone.accent], ['">']],
    [["    </span>"]],
    [["  </span>"]],
    [["</button>"]],
  ];
  return { wide, compact };
}

const Label = ({ children }: { children: React.ReactNode }) => (
  <div className="text-xs font-semibold text-muted">{children}</div>
);

export const Customizer = () => {
  const [effect, setEffect] = useState(effects[0]);
  const [color, setColor] = useState(colors[0]);
  const [size, setSize] = useState(10);
  const [active, setActive] = useState(false);
  const { copied, copy } = useCopy();

  const { wide, compact } = buildCode(effect.value, size, color.name);
  const fill = ((size - MIN_SIZE) / (MAX_SIZE - MIN_SIZE)) * 100;

  return (
    <div className="@container overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_24px_60px_rgb(0_0_0/0.33)]">
      <div className="flex flex-col @min-[32rem]:flex-row">
        <div className="flex h-[150px] items-center justify-center border-b border-line bg-panel-inset bg-[radial-gradient(closest-side,rgb(125_211_252/0.13),transparent)] @min-[32rem]:h-auto @min-[32rem]:w-[210px] @min-[32rem]:shrink-0 @min-[32rem]:border-r @min-[32rem]:border-b-0">
          <button
            type="button"
            aria-label={active ? "Close menu preview" : "Open menu preview"}
            aria-pressed={active}
            onClick={() => setActive(!active)}
            className={classNames(
              "tham rounded-sm focus:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-sky-300/50",
              effect.className,
              sizeClasses[size],
              { "tham-active": active }
            )}
          >
            <span className="tham-box">
              <span className={classNames("tham-inner", color.bg)} />
            </span>
          </button>
        </div>

        <div className="flex w-full flex-col gap-4 p-[18px]">
          <div className="flex flex-col gap-2">
            <Label>Effect</Label>
            <div className="grid grid-cols-3 gap-1.5" role="radiogroup" aria-label="Effect">
              {effects.map((e) => {
                const selected = e.value === effect.value;
                return (
                  <button
                    key={e.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => {
                      setEffect(e);
                      setActive(false);
                    }}
                    className={classNames(
                      "rounded-lg border px-2 py-[7px] text-[13px] font-medium whitespace-nowrap transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-300/50",
                      selected
                        ? "border-sky-300 bg-sky-300/10 text-white"
                        : "border-line bg-panel-inset text-soft hover:text-white"
                    )}
                  >
                    {e.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hidden flex-col gap-2 @min-[32rem]:flex">
            <ColorPicker value={color} onChange={setColor} />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2.5 border-t border-line px-[18px] pt-3.5 pb-[18px] @max-[32rem]:border-t-0 @max-[32rem]:pt-0">
        <label htmlFor="tham-size">
          <Label>Size</Label>
        </label>
        <input
          id="tham-size"
          type="range"
          min={MIN_SIZE}
          max={MAX_SIZE}
          step={1}
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          aria-valuetext={`tham-w-${size}, ${size * 4} pixels`}
          className="size-range"
          style={{ "--fill": `${fill}%` } as React.CSSProperties}
        />
        <div className="mt-2 flex flex-col gap-2 @min-[32rem]:hidden">
          <ColorPicker value={color} onChange={setColor} />
        </div>
      </div>

      <div className="border-t border-line bg-code">
        <div className="flex items-center justify-between border-b border-line py-2 pr-2.5 pl-[18px]">
          <span className="font-mono text-xs text-muted">HTML</span>
          <button
            type="button"
            onClick={() => copy(linesToText(wide))}
            className="flex items-center gap-1.5 rounded-[7px] bg-sky-300 px-2.5 py-[5px] text-xs font-semibold text-page transition-colors hover:bg-sky-200 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-sky-300/50"
          >
            {copied ? (
              <CheckIcon className="size-[13px]" />
            ) : (
              <CopyIcon className="size-[13px]" />
            )}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <CodeLines
          lines={wide}
          className="hidden px-[18px] pt-3 pb-3.5 text-[13px] leading-[1.2] @min-[32rem]:block"
          gutterClassName="gap-x-3.5 gap-y-[5px]"
        />
        <CodeLines
          lines={compact}
          className="px-[18px] pt-3 pb-3.5 text-[13px] leading-[1.2] @min-[32rem]:hidden"
          gutterClassName="gap-x-3.5 gap-y-[5px]"
        />
      </div>
    </div>
  );
};

type ColorPickerProps = {
  value: (typeof colors)[number];
  onChange: (color: (typeof colors)[number]) => void;
};

const ColorPicker = ({ value, onChange }: ColorPickerProps) => (
  <>
    <Label>Color</Label>
    <div className="flex justify-between" role="radiogroup" aria-label="Color">
      {colors.map((c) => {
        const selected = c.name === value.name;
        return (
          <button
            key={c.name}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={c.name}
            onClick={() => onChange(c)}
            className={classNames(
              "flex size-8 items-center justify-center rounded-full focus:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300/50",
              selected && ["ring-2 ring-inset", c.ring]
            )}
          >
            <span className={classNames("size-6 rounded-full", c.bg)} />
          </button>
        );
      })}
    </div>
  </>
);
