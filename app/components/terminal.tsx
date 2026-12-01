import { useEffect, useState } from "react";
import { useReducedMotion } from "@mantine/hooks";

export type TerminalLine =
  | { kind: "cmd"; text: string }
  | { kind: "out"; text: string }
  | { kind: "gap" };

const TYPE_MS = 15;
const LINE_PAUSE_MS = 240;

function useTypedLines(lines: TerminalLine[], reduceMotion: boolean) {
  const [pos, setPos] = useState<{ line: number; char: number }>({ line: 0, char: 0 });

  useEffect(() => {
    if (reduceMotion) return;

    let cancelled = false;
    let timer: number;
    let line = 0;
    let char = 0;

    const tick = () => {
      if (cancelled) return;
      const current = lines[line];
      const max = current && current.kind !== "gap" ? current.text.length : 0;

      if (char < max) {
        char += 1;
        setPos({ line, char });
        timer = window.setTimeout(tick, TYPE_MS);
      } else if (line + 1 < lines.length) {
        line += 1;
        char = 0;
        setPos({ line, char: 0 });
        timer = window.setTimeout(tick, LINE_PAUSE_MS);
      } else {
        setPos({ line, char: max });
      }
    };

    timer = window.setTimeout(tick, 450);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [lines, reduceMotion]);

  return pos;
}

function Cursor() {
  return <span className="terminal__cursor" aria-hidden="true" />;
}

function FullLine({ line, prompt }: { line: TerminalLine; prompt: string }) {
  if (line.kind === "gap") {
    return <div className="terminal__gap" />;
  }
  if (line.kind === "cmd") {
    return (
      <div className="terminal__line">
        <span className="terminal__prompt">{prompt}</span>
        <span className="terminal__cmd">{line.text}</span>
      </div>
    );
  }
  return (
    <div className="terminal__line">
      <span className="terminal__out">{line.text}</span>
    </div>
  );
}

export function Terminal({
  lines,
  prompt,
}: {
  lines: TerminalLine[];
  prompt: string;
}) {
  const reduceMotion = useReducedMotion();
  const pos = useTypedLines(lines, reduceMotion);
  const cursor = reduceMotion ? null : pos;

  return (
    <div className="terminal" aria-hidden="true">
      <div className="terminal__bar">
        <span className="terminal__dot terminal__dot--red" />
        <span className="terminal__dot terminal__dot--amber" />
        <span className="terminal__dot terminal__dot--green" />
        <span className="terminal__title">timothy-lee — zsh</span>
      </div>
      <div className="terminal__body">
        {lines.map((line, i) => {
          if (cursor === null) {
            return <FullLine key={i} line={line} prompt={prompt} />;
          }
          if (i > cursor.line) return null;
          const isActive = i === cursor.line;

          if (line.kind === "gap") {
            return <div key={i} className="terminal__gap" />;
          }

          const text = isActive ? line.text.slice(0, cursor.char) : line.text;

          if (line.kind === "cmd") {
            return (
              <div key={i} className="terminal__line">
                <span className="terminal__prompt">{prompt}</span>
                <span className="terminal__cmd">{text}</span>
                {isActive && <Cursor />}
              </div>
            );
          }

          return (
            <div key={i} className="terminal__line">
              <span className="terminal__out">{text}</span>
              {isActive && <Cursor />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
