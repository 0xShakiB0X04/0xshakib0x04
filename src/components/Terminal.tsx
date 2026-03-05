import { useState, useEffect, useCallback, useRef } from 'react';

const TERMINAL_LINES = [
  { type: 'cmd', text: 'whoami' },
  { type: 'out', text: 'Security Researcher & Bug Bounty Hunter | 0xshakib0x04' },
  { type: 'cmd', text: 'cat profile.json' },
  { type: 'out', text: '{ "experience": "3+ years", "focus": ["web_security", "mobile_security", "network_testing"] }' },
  { type: 'cmd', text: 'ls research/' },
  { type: 'out', text: 'bug-bounty  writeups  recon  security-tools' },
  { type: 'cmd', text: 'echo mission && status' },
  { type: 'out', text: 'Finding vulnerabilities • sharing knowledge • improving security' },
  { type: 'warn', text: 'Reminder: Only test systems with proper authorization.' },
];

const COMMANDS: Record<string, string[]> = {
  help: [
    '╔══════════════════════════════╗',
    '║   Available Commands         ║',
    '╚══════════════════════════════╝',
    '  whoami       → identity info',
    '  skills       → skill set',
    '  experience   → experience details',
    '  projects     → research work',
    '  blog         → blog information',
    '  contact      → contact info',
    '  matrix       → go deeper',
    '  clear        → clear screen',
  ],

  whoami: [
    '┌─ Identity ───────────────────',
    '│ Handle : 0xshakib0x04',
    '│ Role   : Security Researcher & Bug Bounty Hunter',
    '│ Field  : Cybersecurity & Bug Bounty',
    '└──────────────────────────────',
  ],

  skills: [
    '┌─ Skills ─────────────────────',
    '│ Web Application Security',
    '│ Mobile Application Security',
    '│ Network Security Testing',
    '│ Vulnerability Assessment',
    '│ Bug Bounty Research',
    '└──────────────────────────────',
  ],

  experience: [
    '┌─ Experience ─────────────────',
    '│ 3+ years of experience in',
    '│ web and mobile application',
    '│ security assessments and',
    '│ network security testing.',
    '└──────────────────────────────',
  ],

  projects: [
    '┌─ Research Work ──────────────',
    '│ Bug Bounty Testing',
    '│ Security Writeups',
    '│ Vulnerability Research',
    '│ Recon Methodology',
    '└──────────────────────────────',
    '→ Scroll to Projects section for details',
  ],

  blog: [
    '┌─ Blog ───────────────────────',
    '│ Writing cybersecurity and',
    '│ bug bounty articles.',
    '│ Guest writer on security blogs',
    '│ Personal blog:',
    '│ blog.0xshakib0x04',
    '└──────────────────────────────',
  ],

  contact: [
    '┌─ Contact ────────────────────',
    '│ Blog : blog.0xshakib0x04',
    '│ Email: see contact section',
    '│ Open for collaboration',
    '└──────────────────────────────',
  ],

  matrix: [
    'Wake up, hacker...',
    'The system is deeper than it looks.',
    'Follow the signal.',
    '',
    '01001000 01100001 01100011 01101011',
    '→ curiosity unlocked.',
  ],
};

const EASTER_EGGS: Record<string, string[]> = {
  hack: ['Nice try! Ethical hackers always ask permission.'],
  ls: ['bug-bounty  writeups  recon  security-tools'],
  pwd: ['/home/0xshakib0x04/security-lab'],
  uname: ['Linux kali 6.x amd64'],
  date: [new Date().toString()],
  'echo hello': ['Hello, Security Researcher & Bug Bounty Hunter.'],
  nmap: ['Starting Nmap scan... Target: curiosity — Port 443: OPEN'],
  cat: ["cat: missing filename. Try 'cat profile.json'"],
};

export default function Terminal({ onReplayRef }: { onReplayRef?: (fn: () => void) => void }) {
  const [displayedLines, setDisplayedLines] = useState<{ type: string; text: string }[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [inputValue, setInputValue] = useState('');
  const [interactiveMode, setInteractiveMode] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const timeoutRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  const replay = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDisplayedLines([]);
    setCurrentLine(0);
    setCurrentChar(0);
    setIsTyping(true);
    setInteractiveMode(false);
    setInputValue('');
    setHistory([]);
    setHistoryIndex(-1);
  }, []);

  useEffect(() => {
    if (onReplayRef) onReplayRef(replay);
  }, [onReplayRef, replay]);

  useEffect(() => {
    if (!isTyping || currentLine >= TERMINAL_LINES.length) {
      if (currentLine >= TERMINAL_LINES.length) {
        setIsTyping(false);
        setInteractiveMode(true);
        setTimeout(() => inputRef.current?.focus(), 100);
      }
      return;
    }

    const line = TERMINAL_LINES[currentLine];
    const speed = line.type === 'cmd' ? 40 : 8;

    if (currentChar < line.text.length) {
      timeoutRef.current = window.setTimeout(() => {
        setCurrentChar((c) => c + 1);
      }, speed);
    } else {
      timeoutRef.current = window.setTimeout(() => {
        setDisplayedLines((prev) => [...prev, line]);
        setCurrentLine((l) => l + 1);
        setCurrentChar(0);
      }, line.type === 'cmd' ? 300 : 150);
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [isTyping, currentLine, currentChar]);

  useEffect(() => {
    scrollToBottom();
  }, [displayedLines, scrollToBottom]);

  const currentTyping =
    isTyping && currentLine < TERMINAL_LINES.length
      ? {
          type: TERMINAL_LINES[currentLine].type,
          text: TERMINAL_LINES[currentLine].text.slice(0, currentChar),
        }
      : null;

  const handleCommand = useCallback((cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    setHistory((h) => [trimmed, ...h]);
    setHistoryIndex(-1);

    const newLines: { type: string; text: string }[] = [{ type: 'cmd', text: cmd.trim() }];

    if (trimmed === 'clear') {
      setDisplayedLines([]);
      return;
    }

    const response =
      COMMANDS[trimmed] ||
      EASTER_EGGS[trimmed] ||
      [`Command not found: ${trimmed}`, "Type 'help' to see available commands."];

    response.forEach((line) => newLines.push({ type: 'out', text: line }));

    setDisplayedLines((prev) => [...prev, ...newLines]);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(inputValue);
      setInputValue('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const newIndex = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(newIndex);
      setInputValue(history[newIndex] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const newIndex = Math.max(historyIndex - 1, -1);
      setHistoryIndex(newIndex);
      setInputValue(newIndex === -1 ? '' : history[newIndex]);
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setDisplayedLines([]);
    }
  };

  return (
    <div
      aria-label="Interactive terminal"
      role="log"
      className="rounded-xl border border-border bg-card/80 backdrop-blur-sm overflow-hidden"
      onClick={() => interactiveMode && inputRef.current?.focus()}
    >
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border">
        <span className="w-3 h-3 rounded-full bg-red-500" />
        <span className="w-3 h-3 rounded-full bg-yellow-500" />
        <span className="w-3 h-3 rounded-full bg-green-500" />
        <span className="ml-3 text-xs font-mono text-muted-foreground">
          terminal {interactiveMode && <span className="text-primary/60">— interactive mode ✓</span>}
        </span>
      </div>

      <div ref={scrollRef} className="p-4 font-mono text-xs sm:text-sm max-h-[400px] overflow-y-auto">
        {displayedLines.map((line, i) => (
          <TerminalLine key={i} type={line.type} text={line.text} />
        ))}

        {currentTyping && (
          <TerminalLine type={currentTyping.type} text={currentTyping.text} showCursor />
        )}

        {interactiveMode && (
          <div>
            <div className="text-primary/40 text-[10px] mt-2 mb-1">
              ↑ type 'help' for commands
            </div>

            <div className="flex items-center gap-1">
              <span className="text-primary">┌──(</span>
              <span className="text-secondary">0xshakib0x04㉿security-lab</span>
              <span className="text-primary">)-[portfolio]</span>
            </div>

            <div className="flex items-center gap-1">
              <span className="text-primary">└─$ </span>
              <input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent outline-none text-foreground caret-primary font-mono text-xs sm:text-sm"
                spellCheck={false}
                autoComplete="off"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function TerminalLine({ type, text, showCursor }: { type: string; text: string; showCursor?: boolean }) {
  if (type === 'cmd') {
    return (
      <div className="mb-0.5">
        <span className="text-primary">$ </span>
        <span>{text}</span>
        {showCursor && <span className="blink-cursor">▌</span>}
      </div>
    );
  }

  if (type === 'warn') {
    return (
      <div className="mb-1 text-yellow-400">
        {text}
        {showCursor && <span className="blink-cursor">▌</span>}
      </div>
    );
  }

  return (
    <div className="mb-0.5 text-muted-foreground pl-2 whitespace-pre-wrap">
      {text}
      {showCursor && <span className="blink-cursor">▌</span>}
    </div>
  );
}