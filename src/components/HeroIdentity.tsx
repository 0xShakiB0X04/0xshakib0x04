import { toast } from "sonner";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

const BADGES = [
  "3+ Years Security Experience",
  "Web App Security",
  "Mobile App Security",
  "Network Security Testing",
];

const CHIPS = [
  "Bug Bounty",
  "Vulnerability Research",
  "Cybersecurity Blogging",
];

const FULL_NAME = "0xshakib0x04";

const CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function useHackerText(text: string, speed = 45, revealDelay = 80) {
  const [display, setDisplay] = useState("");
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    let revealed = 0;

    const animate = () => {
      if (revealed >= text.length) {
        setDisplay(text);
        return;
      }

      revealed++;

      let result = "";

      for (let i = 0; i < text.length; i++) {
        if (i < revealed) result += text[i];
        else result += CHARS[Math.floor(Math.random() * CHARS.length)];
      }

      setDisplay(result);

      frameRef.current = window.setTimeout(animate, speed);
    };

    const init = setTimeout(animate, revealDelay);

    return () => {
      clearTimeout(init);
      if (frameRef.current) clearTimeout(frameRef.current);
    };
  }, [text, speed, revealDelay]);

  return display;
}

function copyHandle() {
  navigator.clipboard
    .writeText("0xshakib0x04")
    .then(() => toast.success("Handle copied"))
    .catch(() => toast.error("Copy failed"));
}

export default function HeroIdentity() {
  const hackerName = useHackerText(FULL_NAME);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="space-y-6"
    >
      {/* HERO CARD */}

      <div className="relative rounded-2xl border border-border bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl p-7 shadow-[0_10px_40px_rgba(0,0,0,0.35)]">

        {/* NAME */}

        <div className="mb-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">

            <span
              className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-green-500 bg-clip-text text-transparent"
            >
              {hackerName}
            </span>

          </h1>

          <p className="mt-2 text-sm font-mono text-muted-foreground tracking-wider">
            Security Researcher & Bug Bounty Hunter
          </p>

          <div className="mt-3 h-[2px] w-40 bg-gradient-to-r from-cyan-400 via-green-400 to-transparent rounded-full" />
        </div>

        {/* BADGES */}

        <div className="flex flex-wrap gap-2 mt-6">
          {BADGES.map((b, i) => (
            <motion.span
              key={b}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="px-3 py-1.5 rounded-md text-xs font-mono
              bg-white/5 border border-white/10
              text-muted-foreground hover:text-white
              hover:border-emerald-400/50 transition-all"
            >
              {b}
            </motion.span>
          ))}
        </div>

        {/* BUTTONS */}

        <div className="flex flex-wrap gap-3 mt-7">

          <a
            href="#contact"
           className="px-5 py-2.5 rounded-lg text-xs font-mono
            bg-gradient-to-r from-emerald-500 to-green-400
            text-black font-semibold
            hover:brightness-110 transition"
          >
            Contact
          </a>

          <button
            onClick={copyHandle}
            className="px-5 py-2.5 rounded-lg text-xs font-mono
            border border-border
            hover:border-cyan-400 hover:text-cyan-400
            transition"
          >
            Copy Handle
          </button>

        </div>
      </div>

      {/* FOCUS SECTION */}

      <div className="rounded-2xl border border-border bg-card/70 backdrop-blur-xl p-6">

        <h3 className="text-xs font-mono text-cyan-400 mb-3">// Focus</h3>

        <p className="text-sm text-muted-foreground leading-relaxed">
          Cybersecurity professional with over <strong>3 years of experience</strong>
          in web and mobile application security assessments and network security testing.
          Actively contributing to the security community through vulnerability research,
          bug bounty programs, and cybersecurity blogging.
        </p>

        <div className="flex flex-wrap gap-2 mt-5">
          {CHIPS.map((c) => (
            <span
              key={c}
              className="px-3 py-1.5 rounded-md text-xs font-mono
              bg-white/5 border border-white/10
              text-muted-foreground
              hover:border-cyan-400/50 hover:text-cyan-400 transition"
            >
              {c}
            </span>
          ))}
        </div>

      </div>
    </motion.div>
  );
}