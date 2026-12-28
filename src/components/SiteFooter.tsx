import Link from "next/link";
import type { LarpeesTool } from "@/data/tools";
import { LarpeesMark } from "./LarpeesMark";

interface SiteFooterProps {
  tools: readonly LarpeesTool[];
}

export function SiteFooter({ tools }: SiteFooterProps) {
  return (
    <footer>
      <div className="wrap footer-grid">
        <div>
          <a className="brand" href="#top">
            <LarpeesMark size="sm" decorative />
            <span className="brand-name">Larpees</span>
          </a>
          <p className="footer-note">
            Independent open-source student project in the Philippines.
            Unaffiliated with any university.
          </p>
        </div>

        <div className="footer-col">
          <h2>Published tools</h2>
          <ul>
            {tools.map((tool) => (
              <li key={tool.slug}>
                <a
                  href={tool.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {tool.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h2>Open source</h2>
          <ul>
            <li>
              <a
                href="https://github.com/Larpees"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Organization
              </a>
            </li>
            {tools.map((tool) => (
              <li key={tool.slug}>
                <a
                  href={`${tool.repoUrl}/issues`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {tool.name} Issues
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h2>Legal</h2>
          <ul>
            <li>
              <Link href="/terms/" prefetch={false}>
                Terms of use
              </Link>
            </li>
            <li>
              <Link href="/privacy/" prefetch={false}>
                Privacy notice
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
