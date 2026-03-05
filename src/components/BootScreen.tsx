import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SYSTEM_LOGS = [
  "[SYSTEM] Boot sequence initiated...",
  "[SYSTEM] Loading security modules...",
  "[SCAN] Checking system integrity...",
  "[SCAN] Verifying encrypted channels...",
  "[ACCESS] Firewall handshake complete",
  "[ACCESS] Root privileges granted",
];

export default function BootLoader() {
  const [visible, setVisible] = useState(true);
  const [logs, setLogs] = useState<string[]>([]);
  const [showIdentity, setShowIdentity] = useState(false);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    let index = 0;

    const timer = setInterval(() => {
      if (index < SYSTEM_LOGS.length) {
        setLogs((prev) => [...prev, SYSTEM_LOGS[index]]);
        index++;
      } else {
        clearInterval(timer);

        setTimeout(() => setShowIdentity(true), 400);
        setTimeout(() => setComplete(true), 2300);
        setTimeout(() => setVisible(false), 3000);
      }
    }, 150);

    return () => clearInterval(timer);
  }, []);

  if (!visible) return null;

  return (
    <AnimatePresence>
      {!complete && (
        <motion.div
          key="boot"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
        >
          <div className="w-full max-w-xl p-5 m-1 border border-green-500/30 rounded-lg bg-black/80 shadow-xl font-mono text-sm text-green-400">
            
            {/* Terminal Logs */}
            {logs.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className="mb-1"
              >
                {line}
              </motion.div>
            ))}

            {!showIdentity && (
              <span className="animate-pulse text-green-400">▌</span>
            )}

            {/* Identity Reveal */}
            <AnimatePresence>
              {showIdentity && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7 }}
                  className="text-center mt-8"
                >
                  <h1 className="text-3xl md:text-5xl font-bold tracking-widest text-green-400">
                 0xshakib0x04
                  </h1>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-xs text-green-300 mt-3 uppercase tracking-wider"
                  >
                    System Access Confirmed
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}