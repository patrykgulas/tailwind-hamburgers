import classNames from "classnames";
import { CSSProperties, ReactNode, useEffect, useState } from "react";
import { effects } from "../components/Customizer";

// A dev-only page for trying every effect with any size, speed and color.
//
// Named sizes and speeds use the real classes, written out in full so
// Tailwind's scanner generates them. Custom values typed at runtime can't be
// turned into classes after the build, so they're applied through the same
// custom properties the classes set (--tham-w, --tham-speed); the class you'd
// write is shown next to each hamburger.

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

const speedClasses: Record<string, string> = {
  "50": "tham-speed-50",
  "75": "tham-speed-75",
  "100": "tham-speed-100",
  "125": "tham-speed-125",
  "150": "tham-speed-150",
  "200": "tham-speed-200",
};

const colors: Record<string, string> = {
  "sky-300": "bg-sky-300",
  "indigo-300": "bg-indigo-300",
  "pink-300": "bg-pink-300",
  "amber-300": "bg-amber-300",
  "emerald-300": "bg-emerald-300",
  "red-400": "bg-red-400",
  white: "bg-white",
  black: "bg-black",
};

// Same rule as the plugin: a plain number is Tailwind spacing units (4px).
const toWidth = (value: string) =>
  /^\d+(\.\d+)?$/.test(value) ? `${Number(value) * 4}px` : value;

const isPlainNumber = (value: string) => /^\d*\.?\d+$/.test(value);

const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <label className="flex flex-col gap-1.5">
    <span className="text-xs font-semibold text-muted">{label}</span>
    {children}
  </label>
);

const inputClass =
  "h-9 rounded-lg border border-line bg-panel-inset px-3 text-sm text-white placeholder:text-faint focus:border-sky-300 focus:outline-hidden";

const Toggle = ({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  children: ReactNode;
}) => (
  <button
    type="button"
    aria-pressed={checked}
    onClick={() => onChange(!checked)}
    className={classNames(
      "h-9 rounded-lg border px-3 text-sm font-medium transition-colors",
      checked
        ? "border-sky-300 bg-sky-300/10 text-white"
        : "border-line bg-panel-inset text-soft hover:text-white"
    )}
  >
    {children}
  </button>
);

function PlaygroundPage() {
  const [sizeMode, setSizeMode] = useState<"named" | "custom">("named");
  const [size, setSize] = useState(10);
  const [customSize, setCustomSize] = useState("42px");
  const [speedMode, setSpeedMode] = useState<"named" | "custom">("named");
  const [speed, setSpeed] = useState("100");
  const [customSpeed, setCustomSpeed] = useState("0.25");
  const [color, setColor] = useState("sky-300");
  const [lightBackground, setLightBackground] = useState(false);
  const [onlyEffect, setOnlyEffect] = useState("all");
  const [active, setActive] = useState<Record<string, boolean>>({});
  const [autoplay, setAutoplay] = useState(false);
  const [interval, setIntervalMs] = useState(1200);

  const shown = effects.filter((e) => onlyEffect === "all" || e.value === onlyEffect);
  const allActive = shown.every((e) => active[e.value]);

  const setAll = (value: boolean) =>
    setActive(Object.fromEntries(effects.map((e) => [e.value, value])));

  useEffect(() => {
    if (!autoplay) return;
    let open = allActive;
    const id = window.setInterval(() => {
      open = !open;
      setAll(open);
    }, interval);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay, interval]);

  const customSizeValid = customSize.trim() !== "";
  const customSpeedValid = isPlainNumber(customSpeed) && Number(customSpeed) > 0;

  const sizeClass =
    sizeMode === "named" ? sizeClasses[size] : `tham-w-[${customSize.trim()}]`;
  const speedClass =
    speedMode === "named"
      ? speed === "100"
        ? ""
        : speedClasses[speed]
      : `tham-speed-[${customSpeed}]`;

  // Custom values go in as the custom properties their classes would set.
  const style = {
    ...(sizeMode === "custom" && customSizeValid
      ? { "--tham-w": toWidth(customSize.trim()) }
      : {}),
    ...(speedMode === "custom" && customSpeedValid
      ? { "--tham-speed": customSpeed }
      : {}),
  } as CSSProperties;

  return (
    <div className="min-h-screen bg-page px-6 py-10 text-white">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-3xl font-medium tracking-tight">Playground</h1>
          <p className="max-w-2xl text-sm text-soft">
            Try every effect with any size, speed and color. Click a hamburger to
            toggle it. Custom values are applied through <code>--tham-w</code> and{" "}
            <code>--tham-speed</code>, which is what their arbitrary classes set.
          </p>
        </div>

        <div className="grid gap-5 rounded-2xl border border-line bg-panel p-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3">
            <div className="flex gap-2">
              <Toggle checked={sizeMode === "named"} onChange={() => setSizeMode("named")}>
                Named size
              </Toggle>
              <Toggle checked={sizeMode === "custom"} onChange={() => setSizeMode("custom")}>
                Custom
              </Toggle>
            </div>
            {sizeMode === "named" ? (
              <Field label={`Size: tham-w-${size} (${size * 4}px)`}>
                <input
                  type="range"
                  min={4}
                  max={12}
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                />
              </Field>
            ) : (
              <Field label="Width: 13, 42px, 3rem, …">
                <input
                  className={inputClass}
                  value={customSize}
                  onChange={(e) => setCustomSize(e.target.value)}
                  placeholder="42px"
                />
                {!customSizeValid && (
                  <span className="text-xs text-red-400">Enter a width, like 42px or 13.</span>
                )}
              </Field>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex gap-2">
              <Toggle checked={speedMode === "named"} onChange={() => setSpeedMode("named")}>
                Named speed
              </Toggle>
              <Toggle checked={speedMode === "custom"} onChange={() => setSpeedMode("custom")}>
                Custom
              </Toggle>
            </div>
            {speedMode === "named" ? (
              <Field label="Speed">
                <select className={inputClass} value={speed} onChange={(e) => setSpeed(e.target.value)}>
                  {Object.keys(speedClasses).map((s) => (
                    <option key={s} value={s}>
                      {s === "100" ? "100 (default)" : `${s} (${Number(s) / 100}×)`}
                    </option>
                  ))}
                </select>
              </Field>
            ) : (
              <Field label="Multiplier: 0.25 is slow motion">
                <input
                  className={inputClass}
                  value={customSpeed}
                  onChange={(e) => setCustomSpeed(e.target.value)}
                  placeholder="0.25"
                />
                {!customSpeedValid && (
                  <span className="text-xs text-red-400">Enter a number above 0, like 0.25.</span>
                )}
              </Field>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <Field label="Effect">
              <select className={inputClass} value={onlyEffect} onChange={(e) => setOnlyEffect(e.target.value)}>
                <option value="all">All effects</option>
                {effects.map((e) => (
                  <option key={e.value} value={e.value}>
                    {e.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Color">
              <select className={inputClass} value={color} onChange={(e) => setColor(e.target.value)}>
                {Object.keys(colors).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              <Toggle checked={allActive} onChange={(v) => setAll(v)}>
                {allActive ? "Close all" : "Open all"}
              </Toggle>
              <Toggle checked={autoplay} onChange={setAutoplay}>
                Autoplay
              </Toggle>
              <Toggle checked={lightBackground} onChange={setLightBackground}>
                Light background
              </Toggle>
            </div>
            <Field label={`Autoplay every ${interval} ms`}>
              <input
                type="range"
                min={400}
                max={4000}
                step={100}
                value={interval}
                onChange={(e) => setIntervalMs(Number(e.target.value))}
              />
            </Field>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((effect) => {
            const classes = classNames("tham", effect.className, sizeClass, speedClass);
            const isActive = !!active[effect.value];
            return (
              <div
                key={effect.value}
                className="flex flex-col overflow-hidden rounded-2xl border border-line bg-panel"
              >
                <div className="flex items-center justify-between px-4 pt-3 text-sm">
                  <span className="font-medium">{effect.name}</span>
                  <span className="text-xs text-muted">{isActive ? "open" : "closed"}</span>
                </div>
                <div
                  className={classNames(
                    "m-3 flex h-40 items-center justify-center rounded-xl",
                    lightBackground ? "bg-slate-100" : "bg-panel-inset"
                  )}
                >
                  <button
                    type="button"
                    aria-label={`Toggle ${effect.name}`}
                    aria-pressed={isActive}
                    onClick={() => setActive((a) => ({ ...a, [effect.value]: !a[effect.value] }))}
                    className={classNames(
                      "tham",
                      effect.className,
                      // Named values as real classes; custom ones come in through style.
                      sizeMode === "named" && sizeClasses[size],
                      speedMode === "named" && speedClasses[speed],
                      { "tham-active": isActive }
                    )}
                    style={style}
                  >
                    <span className="tham-box">
                      <span className={classNames("tham-inner", colors[color])} />
                    </span>
                  </button>
                </div>
                <code className="truncate border-t border-line px-4 py-2.5 font-mono text-xs text-code-fg" title={classes}>
                  {classes}
                </code>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function getStaticProps() {
  return {
    notFound: process.env.NODE_ENV === "production",
    props: {},
  };
}

export default PlaygroundPage;
