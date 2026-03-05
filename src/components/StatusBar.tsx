import { useState, useEffect } from "react";

const STATUS_MSGS = [
  "SCANNING TARGET...",
  "ENUMERATING SUBDOMAINS...",
  "TESTING API ENDPOINTS...",
  "CHECKING AUTHENTICATION...",
  "ANALYZING NETWORK TRAFFIC...",
  "SEARCHING FOR VULNERABILITIES...",
  "MONITORING SECURITY EVENTS...",
  "RUNNING RECON MODULE...",
];

export default function StatusBar() {
  const [msg, setMsg] = useState(STATUS_MSGS[0]);
  const [progress, setProgress] = useState(10);
  const [time, setTime] = useState("");

  /* update clock */

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString("en-US", { hour12: false })
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  /* update status */

  useEffect(() => {
    const interval = setInterval(() => {
      setMsg(
        STATUS_MSGS[Math.floor(Math.random() * STATUS_MSGS.length)]
      );

      setProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 15);
        return next > 100 ? 0 : next;
      });
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-t border-border px-4 py-1.5 flex items-center justify-between font-mono text-[10px]">

      {/* left side */}

      <div className="flex items-center gap-3">
        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shadow-[0_0_6px_hsl(148_100%_49%_/_0.8)]" />

        <span className="text-primary/80">
          {msg}
        </span>
      </div>

      {/* right side */}

      <div className="flex items-center gap-3 text-muted-foreground">

        <span>[{progress}%]</span>

        <span>PID:31337</span>

        <span>USER:0xshakib0x04</span>

        <span className="text-primary/60">{time}</span>

      </div>
    </div>
  );
}