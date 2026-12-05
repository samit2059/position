import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  CornerDownLeft,
  ExternalLink,
  Minus,
  Terminal,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { portfolioData } from "@/data/portfolioData";

export type CommandName =
  | "help"
  | "about"
  | "skills"
  | "projects"
  | "education"
  | "contact"
  | "github"
  | "clear";

interface TerminalEntry {
  id: number;
  command?: string;
  output: ReactNode;
}

const COMMANDS: { name: CommandName; description: string }[] = [
  { name: "help", description: "Display all available commands" },
  { name: "about", description: "About Samit Shrestha" },
  { name: "skills", description: "Technical stack & tools" },
  { name: "projects", description: "Featured projects & links" },
  { name: "education", description: "Academic background" },
  { name: "contact", description: "Email, location & social links" },
  { name: "github", description: "Open GitHub profile link" },
  { name: "clear", description: "Clear terminal history" },
];

const QUICK_COMMANDS: CommandName[] = [
  "help",
  "about",
  "skills",
  "projects",
  "education",
  "contact",
  "github",
  "clear",
];

function createWelcomeEntry(): TerminalEntry {
  return {
    id: 0,
    output: (
      <div className="space-y-1.5 text-xs leading-relaxed text-[#A5A1B8]">
        <p className="text-[#C084FC]">
          Welcome to Samit&apos;s interactive portfolio terminal.
        </p>
        <p className="text-[#A5A1B8]">
          Type <span className="text-white">help</span> or click a command
          below to explore.
        </p>
      </div>
    ),
  };
}

function renderCommandOutput(rawCommand: string): ReactNode {
  const cmd = rawCommand.trim().toLowerCase();

  switch (cmd) {
    case "help":
      return (
        <div className="space-y-1.5 text-xs">
          <p className="text-[#C084FC]">Available commands:</p>
          <ul className="space-y-1">
            {COMMANDS.map((item) => (
              <li key={item.name} className="flex gap-3">
                <span className="w-20 shrink-0 font-semibold text-white">
                  {item.name}
                </span>
                <span className="text-[#A5A1B8]">{item.description}</span>
              </li>
            ))}
          </ul>
        </div>
      );

    case "about":
      return (
        <div className="space-y-1.5 text-xs leading-relaxed text-[#A5A1B8]">
          <p className="font-semibold text-white">
            {portfolioData.about.name} — {portfolioData.about.role}
          </p>
          <p>{portfolioData.about.summary}</p>
          <p className="text-[#C084FC]/90">
            {portfolioData.about.opportunityPreference} ·{" "}
            {portfolioData.about.location}
          </p>
        </div>
      );

    case "skills":
      return (
        <div className="space-y-2.5 text-xs">
          {portfolioData.skills.map((group) => (
            <div key={group.category}>
              <p className="mb-1 font-semibold text-[#C084FC]">
                {group.category}
              </p>
              <p className="leading-relaxed text-[#A5A1B8]">
                {group.items.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      );

    case "projects":
      return (
        <div className="space-y-3 text-xs">
          {portfolioData.projects.map((project) => {
            const url = project.liveUrl ?? project.githubUrl;
            return (
              <div
                key={project.id}
                className="border-l border-[#C084FC]/35 pl-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-white">
                      {project.title}
                    </span>
                    <span className="text-[10px] text-[#A5A1B8]">
                      ({project.collaborationLabel})
                    </span>
                  </div>
                  {url &&
                    (project.isInternal ? (
                      <Link
                        to={url}
                        className="inline-flex items-center gap-1 text-[11px] text-[#C084FC] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C084FC]"
                      >
                        Visit
                      </Link>
                    ) : (
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] text-[#C084FC] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C084FC]"
                      >
                        Open <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                </div>
                <p className="mt-0.5 text-[#A5A1B8]">{project.description}</p>
                <p className="mt-0.5 text-[11px] text-[#A855F7]">
                  {project.technologies.join(" · ")}
                </p>
              </div>
            );
          })}
        </div>
      );

    case "education":
      return (
        <div className="space-y-2.5 text-xs">
          {portfolioData.education.map((edu) => (
            <div
              key={edu.institution}
              className="border-l border-[#A855F7]/40 pl-2.5"
            >
              <p className="font-semibold text-white">{edu.institution}</p>
              <p className="text-[11px] text-[#C084FC]">{edu.period}</p>
              <p className="mt-0.5 text-[#A5A1B8]">{edu.details}</p>
            </div>
          ))}
        </div>
      );

    case "contact":
      return (
        <div className="space-y-2 text-xs text-[#A5A1B8]">
          <div>
            <span className="text-[#A5A1B8]/80">Email: </span>
            <a
              href={`mailto:${portfolioData.contact.email}`}
              className="text-[#C084FC] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C084FC]"
            >
              {portfolioData.contact.email}
            </a>
          </div>
          <div>
            <span className="text-[#A5A1B8]/80">Location: </span>
            <span className="text-white">{portfolioData.contact.location}</span>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            {portfolioData.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#C084FC] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C084FC]"
              >
                {social.label} <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>
      );

    case "github":
      return (
        <div className="space-y-1 text-xs text-[#A5A1B8]">
          <p className="text-[#A5A1B8]/80">GitHub profile:</p>
          <a
            href={portfolioData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#C084FC] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C084FC]"
          >
            {portfolioData.contact.github}
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      );

    default:
      return (
        <p className="text-xs text-white/85">
          Command not found:{" "}
          <span className="text-[#A855F7]">{rawCommand}</span>. Type{" "}
          <span className="text-[#C084FC]">help</span> to see available
          commands.
        </p>
      );
  }
}

interface TerminalConsoleProps {
  autoFocus?: boolean;
  onMinimize?: () => void;
  onClose?: () => void;
  className?: string;
}

export function TerminalConsole({
  autoFocus = false,
  onMinimize,
  onClose,
  className = "",
}: TerminalConsoleProps) {
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<TerminalEntry[]>(() => [
    createWelcomeEntry(),
  ]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const nextIdRef = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoFocus) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [autoFocus]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  const executeCommand = useCallback((raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase();
    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);
    setInput("");

    if (normalized === "clear") {
      setEntries([createWelcomeEntry()]);
      return;
    }

    const id = nextIdRef.current++;
    setEntries((prev) => [
      ...prev,
      {
        id,
        command: trimmed,
        output: renderCommandOutput(trimmed),
      },
    ]);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  const handleInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab") {
      const partial = input.trim().toLowerCase();
      if (!partial) return;
      const match = COMMANDS.find((c) => c.name.startsWith(partial));
      if (match) {
        e.preventDefault();
        setInput(match.name);
      }
      return;
    }

    if (e.key === "ArrowUp") {
      if (history.length === 0) return;
      e.preventDefault();
      const nextIndex =
        historyIndex === -1
          ? history.length - 1
          : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
      return;
    }

    if (e.key === "ArrowDown") {
      if (historyIndex === -1) return;
      e.preventDefault();
      if (historyIndex >= history.length - 1) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const nextIndex = historyIndex + 1;
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    }
  };

  const matchingSuggestion = input.trim()
    ? COMMANDS.find(
        (c) =>
          c.name.startsWith(input.trim().toLowerCase()) &&
          c.name !== input.trim().toLowerCase()
      )
    : undefined;

  return (
    <div
      className={`flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0D0A16]/90 font-mono text-white shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-xl ${className}`}
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-[#120E1E]/90 px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs text-white/90">
          <Terminal className="h-3.5 w-3.5 text-[#C084FC]" />
          <span>samit@portfolio: ~</span>
        </div>
        {(onMinimize || onClose) && (
          <div className="flex items-center gap-1">
            {onMinimize && (
              <button
                type="button"
                onClick={onMinimize}
                aria-label="Minimize terminal"
                className="grid h-7 w-7 place-items-center rounded-md text-[#A5A1B8] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
            )}
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="grid h-7 w-7 place-items-center rounded-md text-[#A5A1B8] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}
      </div>

      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className="flex-1 space-y-3.5 overflow-y-auto px-4 py-3.5"
      >
        {entries.map((entry) => (
          <div key={entry.id} className="space-y-1.5">
            {entry.command && (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#C084FC]">$</span>
                <span className="text-white">{entry.command}</span>
              </div>
            )}
            <div className="pl-3.5">{entry.output}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5 border-t border-white/10 bg-[#120E1E]/75 px-3 py-2">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => executeCommand(cmd)}
            className="rounded-md border border-white/10 bg-[#1A132B] px-2 py-0.5 text-[11px] text-[#A5A1B8] transition-colors hover:border-[#C084FC]/50 hover:text-[#C084FC] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C084FC]"
          >
            {cmd}
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-white/10 bg-[#090710] px-4 py-2.5"
      >
        <span className="text-xs font-semibold text-[#C084FC]">$</span>
        <div className="relative flex-1">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Type a command (e.g. help)..."
            aria-label="Terminal command input"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="w-full bg-transparent text-xs text-white placeholder:text-[#A5A1B8]/45 focus:outline-none"
          />
        </div>
        {matchingSuggestion && (
          <button
            type="button"
            onClick={() => setInput(matchingSuggestion.name)}
            className="hidden rounded border border-white/15 px-1.5 py-0.5 text-[10px] text-[#A5A1B8] hover:text-[#C084FC] sm:inline-block"
            title="Press Tab to autocomplete"
          >
            Tab: {matchingSuggestion.name}
          </button>
        )}
        <button
          type="submit"
          aria-label="Run command"
          className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-[#A5A1B8] transition-colors hover:bg-white/10 hover:text-[#C084FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
        >
          <CornerDownLeft className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
}

