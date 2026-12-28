import { LarpeesMark } from "./LarpeesMark";

export function SiteHeader() {
  return (
    <div className="header-outer">
      <header className="header">
        <a className="brand" href="#top">
          <LarpeesMark size="sm" decorative />
          <span className="brand-name">Larpees</span>
        </a>
        <nav className="nav" aria-label="Primary">
          <a href="#tools">Tools</a>
          <a href="#about">How it works</a>
          <a href="#contribute">Contribute</a>
        </nav>
        <div className="header-cta">
          <a className="mobile-tools-link" href="#tools">
            Tools
          </a>
          <a
            className="btn btn-primary btn-sm"
            href="https://github.com/Larpees"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </header>
    </div>
  );
}
