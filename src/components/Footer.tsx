export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-10 px-4 sm:px-6">

      <div className="max-w-6xl mx-auto flex flex-col items-center gap-4">

        {/* Social Links */}

        <div className="flex items-center gap-5">

          <a
            href="https://www.linkedin.com/in/0xshakib0x04"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <i className="fa-brands fa-linkedin text-lg" />
          </a>

          <a
            href="https://www.facebook.com/share/1E2ScJW7mY/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <i className="fa-brands fa-facebook text-lg" />
          </a>

          <a
            href="mailto:sk6014356@gmail.com"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <i className="fa-regular fa-envelope text-lg" />
          </a>

        </div>

        {/* Hacker terminal text */}

        <p className="text-xs font-mono text-muted-foreground">
          [ 0xshakib0x04@cyberspace ~ ] <span className="blink-cursor">_</span>
        </p>

        {/* Copyright */}

        <p className="text-xs font-mono text-muted-foreground/60 text-center">
          © {year} 0xshakib0x04 • Security Researcher & Bug Bounty Hunter
        </p>

      </div>

    </footer>
  );
}