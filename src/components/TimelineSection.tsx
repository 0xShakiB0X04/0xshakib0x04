import { motion } from "framer-motion";

const TIMELINE = [
  {
    year: "present",
    title: "Security Research & Bug Bounty",
    desc: "Actively researching vulnerabilities and participating in bug bounty programs focused on web applications, APIs, and modern attack surfaces.",
    icon: "🎯",
  },
  {
    year: "2024",
    title: "Cybersecurity Blogging",
    desc: "Started publishing cybersecurity and bug bounty articles as a guest writer and on personal blog blog.oxshakib0x04.",
    icon: "✍️",
  },
  {
    year: "2023",
    title: "Web & Network Security Testing",
    desc: "Focused on website security testing, web application vulnerabilities, API security, and network security analysis.",
    icon: "🛡️",
  },
  {
    year: "2022",
    title: "Started Cybersecurity Journey",
    desc: "Began learning cybersecurity fundamentals, ethical hacking techniques, and programming with JavaScript, PHP, and Bash.",
    icon: "🚀",
  },
];

export default function TimelineSection() {
  return (
    <section
      id="timeline"
      aria-label="Timeline"
      className="py-20 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <div className="rounded-xl border border-border bg-card/80 backdrop-blur-sm p-6">

        {/* Title */}

        <h2 className="text-sm font-mono text-primary mb-8">
          $&gt; security_journey.log
        </h2>

        <div className="relative">

          {/* vertical line */}

          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />

          <div className="space-y-8">

            {TIMELINE.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative pl-12"
              >

                {/* dot */}

                <div className="absolute left-2.5 top-1 w-4 h-4 rounded-full border-2 border-primary bg-background shadow-[0_0_10px_hsl(148_100%_49%_/_0.4)]" />

                {/* card */}

                <div className="rounded-lg border border-border bg-muted/20 p-4 hover:border-primary/30 transition-all duration-300">

                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{item.icon}</span>
                    <span className="text-xs font-mono text-primary/60">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="text-sm font-mono text-foreground font-semibold">
                    {item.title}
                  </h3>

                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {item.desc}
                  </p>

                </div>

              </motion.div>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
}