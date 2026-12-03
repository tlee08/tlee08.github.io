import { useReducedMotion } from "@mantine/hooks";
import { useEffect, useRef, useState } from "react";
import { education } from "~/data/education";
import { experience } from "~/data/experience";
import { identity } from "~/data/identity";
import { projects } from "~/data/projects";
import { skillGroups, tooling } from "~/data/skills";
import { socials } from "~/data/socials";

export type TerminalLine =
  | { kind: "cmd"; text: string }
  | { kind: "out"; text: string }
  | { kind: "info"; text: string }
  | { kind: "err"; text: string }
  | { kind: "gap" };

type IntroLine = TerminalLine & { id: string };
type LogEntry = TerminalLine & { id: number };

const INTRO: IntroLine[] = [
  { id: "i0", kind: "cmd", text: "whoami" },
  { id: "i1", kind: "out", text: `${identity.name} — data scientist` },
  { id: "i2", kind: "gap" },
  { id: "i3", kind: "cmd", text: "cat role.md" },
  { id: "i4", kind: "out", text: identity.tagline },
];

type Action = { kind: "type" | "reveal"; line: number };

function useTypewriter(
  lines: TerminalLine[],
  reduceMotion: boolean,
  skip: boolean,
) {
  const [pos, setPos] = useState({ line: 0, char: 0 });

  useEffect(() => {
    if (reduceMotion || skip) return;

    const actions: Action[] = lines.map((l, i) => ({
      kind: l.kind === "cmd" ? "type" : "reveal",
      line: i,
    }));

    let cancelled = false;
    let timer = 0;
    let actionIdx = 0;
    let char = 0;

    const textOf = (index: number) => {
      const l = lines[index];
      return l && "text" in l ? l.text : "";
    };

    const step = () => {
      if (cancelled) return;
      if (actionIdx >= actions.length) return;
      const action = actions[actionIdx];
      if (!action) return;
      const text = textOf(action.line);

      if (action.kind === "type") {
        if (char < text.length) {
          char += 1;
          setPos({ line: action.line, char });
          const cadence =
            45 +
            Math.random() * 80 +
            (Math.random() < 0.1 ? 180 + Math.random() * 160 : 0);
          timer = window.setTimeout(step, cadence);
          return;
        }
        // whole command typed → "think" pause before the machine answers
        actionIdx += 1;
        char = 0;
        timer = window.setTimeout(step, 380 + Math.random() * 300);
        return;
      }

      // output appears in one batch (not typed)
      char = text.length;
      setPos({ line: action.line, char });
      actionIdx += 1;
      char = 0;

      // Advance to the next line immediately so its prompt (or gap) shows the
      // instant the output lands, like a real shell. Then pause before typing
      // the next command (a human "thinking" beat).
      const next = actions[actionIdx];
      if (!next) return;
      setPos({ line: next.line, char: 0 });
      if (next.kind === "type") {
        timer = window.setTimeout(step, 320 + Math.random() * 280);
      } else {
        timer = window.setTimeout(step, 120 + Math.random() * 140);
      }
    };

    timer = window.setTimeout(step, 420);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [lines, reduceMotion, skip]);

  return pos;
}

const line = (text: string): TerminalLine => ({ kind: "out", text });
const info = (text: string): TerminalLine => ({ kind: "info", text });
const err = (text: string): TerminalLine => ({ kind: "err", text });

function findProject(query: string) {
  const q = query.toLowerCase();
  return projects.find(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .includes(q),
  );
}

function runCommand(raw: string): TerminalLine[] {
  const [cmdRaw, ...rest] = raw.trim().split(/\s+/);
  const cmd = (cmdRaw ?? "").toLowerCase();
  const arg = rest.join(" ").trim();
  const argLower = arg.toLowerCase();

  switch (cmd) {
    case "help":
      return [
        info("commands:"),
        line("  whoami            who I am"),
        line("  cat role.md       current role & focus"),
        line("  cat about.md      the longer story"),
        line("  ls [projects]     list files / projects"),
        line("  cat <project>     open a project"),
        line("  skills            domains & tools"),
        line("  experience        work history"),
        line("  education         degrees"),
        line("  socials           links"),
        line("  clear             clear the screen"),
      ];
    case "whoami":
      return [line(`${identity.name} — data scientist`)];
    case "pwd":
      return [line("/home/timothy")];
    case "date":
      return [line(new Date().toString())];
    case "echo":
      return [line(arg)];
    case "ls":
      if (argLower.startsWith("project")) {
        return [
          info("projects/"),
          ...projects.map((p) => line(`  ${p.title}`)),
        ];
      }
      return [
        line("about.md   role.md   experience.md   education.md   skills.md"),
        line("projects/   socials.txt"),
      ];
    case "cat": {
      if (!arg) return [err("cat: missing file — try: cat role.md")];
      if (argLower.includes("role")) {
        const current = experience[0];
        return [
          info("# role.md"),
          line(identity.tagline),
          line(`${current.role} @ ${current.organisation} (${current.period})`),
        ];
      }
      if (argLower.includes("about")) {
        return [info("# about.md"), ...identity.about.map((p) => line(p))];
      }
      if (argLower.includes("skill")) return runCommand("skills");
      if (argLower.includes("experience") || argLower.includes("history")) {
        return runCommand("experience");
      }
      if (argLower.includes("education")) return runCommand("education");
      if (argLower.includes("social")) return runCommand("socials");
      if (argLower.includes("project")) return runCommand("ls projects");

      const project = findProject(arg);
      if (project) {
        return [
          info(`# ${project.title}`),
          line(project.description),
          line(project.url),
        ];
      }
      return [err(`cat: ${arg}: no such file`)];
    }
    case "open": {
      if (!arg) return [err("open: missing target")];
      if (argLower.includes("github")) {
        return [
          line(
            socials.find((s) => s.label === "GitHub")?.url ??
              "github.com/tlee08",
          ),
        ];
      }
      if (argLower.includes("linkedin")) {
        return [line(socials.find((s) => s.label === "LinkedIn")?.url ?? "")];
      }
      const project = findProject(arg);
      if (project) return [line(`opening ${project.title} → ${project.url}`)];
      return [err(`open: ${arg}: not found`)];
    }
    case "skills":
      return [
        info("domains:"),
        ...skillGroups.flatMap((group) => [
          line(`  ${group.category}`),
          ...group.items.map((item) => info(`    - ${item}`)),
        ]),
        info("tools:"),
        line(`  ${tooling.join("  ")}`),
      ];
    case "experience":
      return [
        info("experience:"),
        ...experience.flatMap((role) => [
          line(`  ${role.role}`),
          info(`    ${role.organisation} · ${role.period}`),
        ]),
      ];
    case "education":
      return [
        info("education:"),
        ...education.flatMap((row) => [
          line(`  ${row.degree}${row.field !== "—" ? ` — ${row.field}` : ""}`),
          info(`    ${row.institution} · ${row.period} · ${row.result}`),
        ]),
      ];
    case "social":
    case "socials":
      return [
        info("links:"),
        ...socials.map((s) => line(`  ${s.label}  ${s.url}`)),
      ];
    case "sudo":
    case "su":
      return [
        err(
          "timothy is not in the sudoers file. This incident has been reported.",
        ),
      ];
    case "rm":
      return [err(`rm: refusing to remove '${arg || "*"}'. nice try.`)];
    case "exit":
    case "quit":
    case "logout":
      return [info("there is no exit. scroll instead. ↓")];
    default:
      return [err(`command not found: ${cmdRaw}. type 'help'.`)];
  }
}

function Cursor() {
  return <span className="terminal__cursor" aria-hidden="true" />;
}

function LogLine({ line: l, prompt }: { line: TerminalLine; prompt: string }) {
  if (l.kind === "gap") return <div className="terminal__gap" />;
  if (l.kind === "cmd") {
    return (
      <div className="terminal__line">
        <span className="terminal__prompt">{prompt}</span>
        <span className="terminal__cmd">{l.text}</span>
      </div>
    );
  }
  const cls =
    l.kind === "info"
      ? "terminal__info"
      : l.kind === "err"
        ? "terminal__err"
        : "terminal__out";
  return (
    <div className="terminal__line">
      <span className={cls}>{l.text}</span>
    </div>
  );
}

export function Terminal({
  prompt = "tim@portfolio ~ $",
}: {
  prompt?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [log, setLog] = useState<LogEntry[]>([]);
  const [input, setInput] = useState("");
  const logId = useRef(0);
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [skipIntro, setSkipIntro] = useState(false);
  const pos = useTypewriter(INTRO, reduceMotion, skipIntro);
  const bodyRef = useRef<HTMLDivElement>(null);

  const fullIntro = reduceMotion || skipIntro;

  // biome-ignore lint/correctness/useExhaustiveDependencies: re-scroll to bottom when output or intro advances
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [log, pos]);

  const submit = () => {
    const value = input.trim();
    setInput("");
    setSkipIntro(true);
    if (!value) return;

    setHistory((h) => [...h, value]);
    setHistIdx(-1);

    if (value.split(/\s+/)[0]?.toLowerCase() === "clear") {
      setLog([]);
      return;
    }

    let nextId = logId.current;
    const entries: LogEntry[] = [
      { kind: "cmd", text: value, id: nextId++ },
      ...runCommand(value).map((l): LogEntry => ({ ...l, id: nextId++ })),
      { kind: "gap", id: nextId++ },
    ];
    logId.current = nextId;
    setLog((prev) => [...prev, ...entries]);
  };

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next = histIdx < 0 ? history.length - 1 : Math.max(0, histIdx - 1);
      setHistIdx(next);
      setInput(history[next] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx < 0) return;
      const next = histIdx + 1;
      if (next >= history.length) {
        setHistIdx(-1);
        setInput("");
      } else {
        setHistIdx(next);
        setInput(history[next] ?? "");
      }
    }
  };

  const lastIntro = INTRO[INTRO.length - 1];
  const lastIntroText = lastIntro && "text" in lastIntro ? lastIntro.text : "";
  const introDone =
    fullIntro ||
    (pos.line >= INTRO.length - 1 && pos.char >= lastIntroText.length);

  const [promptReady, setPromptReady] = useState(false);
  useEffect(() => {
    if (!introDone) return;
    const timer = window.setTimeout(() => setPromptReady(true), 320);
    return () => window.clearTimeout(timer);
  }, [introDone]);

  return (
    <section
      className="terminal"
      aria-label="Interactive terminal"
      onPointerMove={(e) => {
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        el.style.setProperty(
          "--mx",
          `${(((e.clientX - r.left) / r.width) * 100).toFixed(2)}%`,
        );
        el.style.setProperty(
          "--my",
          `${(((e.clientY - r.top) / r.height) * 100).toFixed(2)}%`,
        );
      }}
    >
      <div className="terminal__bar">
        <span className="terminal__dot terminal__dot--red" />
        <span className="terminal__dot terminal__dot--amber" />
        <span className="terminal__dot terminal__dot--green" />
        <span className="terminal__title">timothy-lee — zsh</span>
      </div>
      <div className="terminal__body" ref={bodyRef}>
        {INTRO.map((introLine, i) => {
          if (!fullIntro && i > pos.line) return null;
          if (introLine.kind === "gap") {
            return <div key={introLine.id} className="terminal__gap" />;
          }
          const text = fullIntro
            ? introLine.text
            : i < pos.line
              ? introLine.text
              : introLine.text.slice(0, pos.char);
          const typing =
            !fullIntro &&
            i === pos.line &&
            introLine.kind === "cmd" &&
            pos.char < introLine.text.length;
          const cls =
            introLine.kind === "cmd"
              ? "terminal__cmd"
              : introLine.kind === "info"
                ? "terminal__info"
                : introLine.kind === "err"
                  ? "terminal__err"
                  : "terminal__out";
          return (
            <div key={introLine.id} className="terminal__line">
              {introLine.kind === "cmd" && (
                <span className="terminal__prompt">{prompt}</span>
              )}
              <span className={cls}>{text}</span>
              {typing && <Cursor />}
            </div>
          );
        })}

        {log.map((logLine) => (
          <LogLine key={logLine.id} line={logLine} prompt={prompt} />
        ))}

        {promptReady && (
          <form
            className="terminal__prompt-row"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <label className="terminal__prompt-line">
              <span className="terminal__prompt">{prompt}</span>
              <input
                className="terminal__input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onInputKeyDown}
                aria-label="Terminal command input. Type help and press Enter."
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                style={{ width: `${Math.max(input.length, 1)}ch` }}
              />
              <span className="terminal__caret" aria-hidden="true" />
              {input.length === 0 && (
                <span className="terminal__typed-hint" aria-hidden="true">
                  type 'help'
                </span>
              )}
            </label>
          </form>
        )}
      </div>
    </section>
  );
}
