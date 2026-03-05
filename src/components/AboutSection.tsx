import { toast } from "sonner";

const CONTACT_BLOCK = `0xshakib0x04
Security Researcher & Bug Bounty Hunter

Experience: 3+ years in Web, Mobile & Network Security

Email: sk6014356@gmail.com
LinkedIn: https://www.linkedin.com/in/0xshakib0x04
Facebook: https://www.facebook.com/share/1E2ScJW7mY/
`;

function copyContact() {
  navigator.clipboard
    .writeText(CONTACT_BLOCK)
    .then(() => toast.success("Contact copied"))
    .catch(() => toast.error("Copy failed"));
}

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About"
      className="py-20 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT SIDE */}

        <div className="lg:col-span-2 rounded-xl border border-border bg-card/80 backdrop-blur-sm p-6 card-glow">

          <h2 className="text-sm font-mono text-primary mb-4">
            $&gt; cat about.md
          </h2>

          <div className="space-y-4">

            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong>0xshakib0x04</strong> is a Security Researcher and Bug
              Bounty Hunter with over <strong>3 years of experience</strong>
              in identifying vulnerabilities across modern digital systems.
            </p>

            <p className="text-sm text-muted-foreground leading-relaxed">
              His work focuses on website security testing, web application
              security, mobile application security, API security testing,
              and network security analysis.
            </p>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Through continuous research and vulnerability discovery,
              he aims to improve digital security and contribute to
              responsible disclosure within the cybersecurity community.
            </p>

            {/* Security Domains */}

            <div className="rounded-lg border border-border bg-muted/30 p-4">

              <h4 className="text-xs font-mono text-primary mb-2">
                // Security Domains
              </h4>

              <div className="flex flex-wrap gap-2">

                {[
                  "Website Security Testing",
                  "Web Application Security",
                  "Mobile Application Security",
                  "API Security Testing",
                  "Network Security Testing",
                ].map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-full text-xs font-mono bg-muted text-muted-foreground"
                  >
                    {item}
                  </span>
                ))}

              </div>
            </div>

            {/* Buttons */}

            <div className="flex flex-wrap gap-2 pt-2">

              <button
                onClick={copyContact}
                className="px-4 py-2 rounded-lg text-xs font-mono border border-border hover:border-primary/40 transition-colors"
              >
                Copy Contact
              </button>

              <a
                href="#skills"
                className="px-4 py-2 rounded-lg text-xs font-mono border border-border hover:border-primary/40 transition-colors"
              >
                View Skills →
              </a>

            </div>

          </div>
        </div>

        {/* RIGHT SIDE */}

        <div className="rounded-xl border border-border bg-card/80 backdrop-blur-sm p-6 card-glow">

          <h2 className="text-sm font-mono text-primary mb-4">
            $&gt; ./profile
          </h2>

          <div className="space-y-4">

            {/* Mission */}

            <div className="rounded-lg border border-border bg-muted/30 p-4">

              <h4 className="text-xs font-mono text-primary mb-1">
                // Mission
              </h4>

              <p className="text-xs text-muted-foreground">
                Discover vulnerabilities, strengthen security systems,
                and contribute to a safer digital ecosystem through
                ethical security research.
              </p>

            </div>

            {/* Ethics */}

            <div className="rounded-lg border border-border bg-muted/30 p-4">

              <h4 className="text-xs font-mono text-yellow-400 mb-1">
                // Ethics
              </h4>

              <p className="text-xs text-muted-foreground">
                All research and security testing is conducted ethically
                and only on systems with proper authorization.
              </p>

            </div>

            {/* Contact Links */}

            <div className="rounded-lg border border-border bg-muted/30 p-4">

              <h4 className="text-xs font-mono text-primary mb-2">
                // Contact
              </h4>

              <div className="flex flex-wrap gap-2">

                <a
                  href="mailto:sk6014356@gmail.com"
                  className="px-2.5 py-1 rounded-full text-xs font-mono bg-muted hover:text-primary transition-colors"
                >
                  Email
                </a>

                <a
                  href="https://www.linkedin.com/in/0xshakib0x04"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-full text-xs font-mono bg-muted hover:text-primary transition-colors"
                >
                  LinkedIn
                </a>

                <a
                  href="https://www.facebook.com/share/1E2ScJW7mY/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-full text-xs font-mono bg-muted hover:text-primary transition-colors"
                >
                  Facebook
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}