import classNames from "classnames";
import { useState } from "react";
import { effects } from "../components/Customizer";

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

// Arbitrary values, written out in full so Tailwind's scanner generates them.
const arbitrarySizes = ["tham-w-[13]", "tham-w-[42px]", "tham-w-[3.5rem]"];
const speeds = [
  "tham-speed-50",
  "tham-speed-75",
  "tham-speed-100",
  "tham-speed-125",
  "tham-speed-150",
  "tham-speed-200",
  "tham-speed-[3]",
];

function DebugPage() {
  const sizes = [4, 5, 6, 7, 8, 9, 10, 11, 12];
  const [opened, setOpened] = useState(false);

  return (
    <div className="flex flex-col gap-2 p-4" onClick={() => setOpened(!opened)}>
      {effects.map((effect) => (
        <div key={effect.value} className="flex items-center gap-2">
          <div className="w-24 text-xs font-medium text-white">{effect.value}</div>
          {sizes.map((size) => (
            <div key={size} className="flex h-16 w-16 items-center justify-center bg-gray-200">
              <div
                className={classNames("tham", effect.className, sizeClasses[size], {
                  "tham-active": opened,
                })}
              >
                <div className="tham-box">
                  <div className="tham-inner" />
                </div>
              </div>
            </div>
          ))}
          {arbitrarySizes.map((size) => (
            <div key={size} className="flex h-16 w-20 items-center justify-center bg-gray-300">
              <div
                className={classNames("tham", effect.className, size, {
                  "tham-active": opened,
                })}
              >
                <div className="tham-box">
                  <div className="tham-inner" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ))}
      <div className="flex items-center gap-2">
        <div className="w-24 text-xs font-medium text-white">turn × speed</div>
        {speeds.map((speed) => (
          <div key={speed} className="flex h-16 w-24 flex-col items-center justify-center gap-1 bg-gray-200">
            <div
              className={classNames("tham tham-e-turn tham-w-8", speed, {
                "tham-active": opened,
              })}
            >
              <div className="tham-box">
                <div className="tham-inner" />
              </div>
            </div>
            <div className="text-[10px]">{speed.replace("tham-speed-", "")}</div>
          </div>
        ))}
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

export default DebugPage;
