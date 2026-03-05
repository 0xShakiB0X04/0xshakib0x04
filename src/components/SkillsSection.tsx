import { motion } from "framer-motion";

const SKILL_COLS = [
  {
    title: "Hacking Skills",
    icon: "🛡️",
    items: [
      "Website Security Testing",
      "Web Application Security Testing",
      "Mobile Application Security Testing",
      "API Security Testing",
      "Network Security Testing",
    ],
  },
  {
    title: "Coding Skills",
    icon: "💻",
    items: [
      "JavaScript",
      "PHP",
      "HTML / CSS",
      "Bash",
    ],
  },
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      aria-label="Skills"
      className="py-20 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <div className="rounded-xl border border-border bg-card/80 backdrop-blur-sm p-6">

        {/* Section Title */}

        <h2 className="text-sm font-mono text-primary mb-10">
          $&gt; skills.json
        </h2>

        {/* Skills Grid */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {SKILL_COLS.map((col, colIdx) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: colIdx * 0.15 }}
              className="rounded-lg border border-border bg-muted/10 p-6 hover:border-primary/30 transition-all duration-300"
            >

              {/* Skill Category */}

              <h3 className="text-sm font-mono text-primary mb-4 flex items-center gap-2">
                <span className="text-lg">{col.icon}</span>
                {col.title}
              </h3>

              {/* Skill List */}

              <div className="flex flex-wrap gap-2">
                {col.items.map((item, i) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: colIdx * 0.1 + i * 0.05 }}
                    className="px-3 py-1.5 rounded-full text-xs font-mono bg-muted text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}