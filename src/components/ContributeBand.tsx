import { ScrollReveal } from "./ScrollReveal";

export function ContributeBand() {
  return (
    <ScrollReveal id="contribute" className="contribute">
      <h2>Spot a correction or want to build the next tool?</h2>
      <p>
        Larpees projects stay useful because students report outdated details,
        clarify tricky sections, and send pull requests on GitHub.
      </p>
      <div className="hero-actions">
        <a
          className="btn btn-primary btn-lg"
          href="https://github.com/Larpees"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore Larpees on GitHub
        </a>
      </div>
    </ScrollReveal>
  );
}
