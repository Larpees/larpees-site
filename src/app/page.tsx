import { ContributeBand } from "@/components/ContributeBand";
import { LarpeesMark } from "@/components/LarpeesMark";
import { Principles } from "@/components/Principles";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ToolDirectory } from "@/components/ToolDirectory";
import { TOOLS } from "@/data/tools";

export default function HomePage() {
  return (
    <>
      <div className="hero-backdrop" aria-hidden="true" />
      <div id="top" className="page-layer">
        <SiteHeader />

        <main id="main-content" className="wrap">
          <section className="hero">
            <LarpeesMark size="hero" className="enter-1" />
            <h1 className="enter-2">
              Open-source tools, ready in your browser.
            </h1>
            <p className="hero-sub enter-3">
              The open-source corner for class projects, useful tools, and ideas
              that made it out of our group chat.
            </p>
            <div className="hero-actions enter-4">
              <a className="btn btn-primary btn-lg" href="#tools">
                Browse Tools
              </a>
              <a
                className="btn btn-secondary btn-lg"
                href="https://github.com/Larpees"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub
              </a>
            </div>
          </section>

          <ToolDirectory tools={TOOLS} />

          <div className="groove" aria-hidden="true" />

          <Principles />

          <div className="groove" aria-hidden="true" />

          <ContributeBand />
        </main>

        <div className="wrap">
          <div className="groove" aria-hidden="true" />
        </div>

        <SiteFooter tools={TOOLS} />
      </div>
    </>
  );
}
