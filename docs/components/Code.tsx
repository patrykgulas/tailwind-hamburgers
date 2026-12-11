import { useEffect, useRef, useState } from "react";

/** A token is text plus an optional color class; a line is a list of tokens. */
export type Token = [text: string, className?: string];
export type CodeLine = Token[];

export const tone = {
  fg: "text-code-fg",
  attr: "text-muted",
  accent: "text-sky-300",
  string: "text-lilac",
  keyword: "text-pink-300",
  dim: "text-faint",
};

export const linesToText = (lines: CodeLine[]) =>
  lines.map((line) => line.map(([text]) => text).join("")).join("\n");

export function useCopy(timeout = 1500) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), timeout);
    } catch {
      setCopied(false);
    }
  };

  return { copied, copy };
}

type CodeLinesProps = {
  lines: CodeLine[];
  /** Gutter content: line numbers by default, or a fixed prompt such as "$". */
  prompt?: string;
  className?: string;
  gutterClassName?: string;
};

export const CodeLines = ({
  lines,
  prompt,
  className = "",
  gutterClassName = "gap-x-[18px]",
}: CodeLinesProps) => (
  <div className={`overflow-x-auto font-mono ${className}`}>
    <div
      className={`grid w-max grid-cols-[auto_1fr] ${gutterClassName} whitespace-pre`}
    >
      {lines.map((line, i) => (
        <div key={i} className="contents">
          <span aria-hidden="true" className="select-none text-right text-faint">
            {prompt ?? i + 1}
          </span>
          <code className={tone.fg}>
            {line.map(([text, cls], j) => (
              <span key={j} className={cls}>
                {text}
              </span>
            ))}
          </code>
        </div>
      ))}
    </div>
  </div>
);
