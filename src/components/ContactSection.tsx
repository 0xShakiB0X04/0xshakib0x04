import { motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Facebook,
  RotateCw,
} from "lucide-react";

const CONTACTS = [
  {
    icon: Mail,
    label: "Email",
    value: "sk6014356@gmail.com",
    href: "mailto:sk6014356@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/0xshakib0x04",
    href: "https://www.linkedin.com/in/0xshakib0x04",
  },
  {
    icon: Facebook,
    label: "Facebook",
    value: "facebook.com/0xshakib0x04",
    href: "https://www.facebook.com/share/1E2ScJW7mY/",
  },
];

export default function ContactSection({
  onReplay,
}: {
  onReplay?: () => void;
}) {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="py-20 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <div className="rounded-xl border border-border bg-card/80 backdrop-blur-sm p-6 card-glow neon-border">

        {/* Title */}

        <h2 className="text-sm font-mono text-primary mb-6 section-header">
          $&gt; connect --contact
        </h2>

        {/* Contact Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          {CONTACTS.map((c, i) => {
            const Icon = c.icon;

            return (
              <motion.a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex items-center gap-4 p-5 rounded-lg border border-border bg-muted/20 hover:border-primary/30 hover:bg-muted/30 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-5 h-5 text-primary" />
                </div>

                <div>
                  <p className="text-sm font-mono text-foreground group-hover:text-primary transition-colors">
                    {c.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{c.value}</p>
                </div>
              </motion.a>
            );
          })}

        </div>

        {/* Buttons */}

        <div className="flex flex-wrap justify-center gap-3 mt-8">

          <a
            href="#home"
            className="px-5 py-2.5 rounded-lg text-xs font-mono border border-border text-foreground hover:border-primary/40 hover:text-primary transition-all duration-300"
          >
            ↑ Back to Top
          </a>

          {onReplay && (
            <button
              onClick={onReplay}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-mono border border-border text-foreground hover:border-primary/40 hover:text-primary transition-all duration-300"
            >
              <RotateCw className="w-4 h-4" />
              Replay Terminal
            </button>
          )}

        </div>

      </div>
    </section>
  );
}