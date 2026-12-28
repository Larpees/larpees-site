import type { Metadata } from "next";
import Link from "next/link";
import { LarpeesMark } from "@/components/LarpeesMark";

export const metadata: Metadata = {
  title: "Terms of use | Larpees",
  description:
    "Larpees central hub purpose, accuracy limits, open-source credits, and linked tools.",
};

export default function TermsPage() {
  return (
    <div className="page-layer">
      <div className="header-outer">
        <header className="header">
          <Link className="brand" href="/">
            <LarpeesMark size="sm" decorative />
            <span className="brand-name">Larpees</span>
          </Link>
          <nav className="nav" aria-label="Primary">
            <Link href="/#tools">Tools</Link>
            <Link href="/privacy/">Privacy notice</Link>
          </nav>
          <div className="header-cta">
            <Link className="btn btn-secondary btn-sm" href="/">
              Back to hub
            </Link>
          </div>
        </header>
      </div>

      <main id="main-content" className="notice-main">
        <h1>Terms of use</h1>
        <p className="notice-updated">
          Last updated <time dateTime="2026-12-28">December 28, 2026</time>
        </p>
        <p className="notice-intro">
          Larpees is a free, independent open-source directory for student-built
          tools and class projects. It is maintained by students in the
          Philippines and is unaffiliated with Bulacan State University or any
          other school.
        </p>

        <section className="notice-section" aria-labelledby="purpose">
          <h2 id="purpose">What this site provides</h2>
          <p>
            This central hub lists published Larpees tools, summarizes what each
            project does, and links directly to each live site and public GitHub
            repository. No account is required to browse or filter the
            directory.
          </p>
        </section>

        <section className="notice-section" aria-labelledby="accuracy">
          <h2 id="accuracy">Accuracy and limitations</h2>
          <p>
            Directory descriptions and linked projects are maintained by student
            volunteers and updated manually. Information on this hub is provided
            as a practical aid and does not replace official academic
            instructions, campus announcements, or university records.
          </p>
        </section>

        <section className="notice-section" aria-labelledby="availability">
          <h2 id="availability">Availability and updates</h2>
          <p>
            We work to keep links and descriptions accurate, but cannot
            guarantee uninterrupted availability or a fixed update schedule.
            Listed tools may change, move, or be archived over time.
          </p>
        </section>

        <section className="notice-section" aria-labelledby="credits">
          <h2 id="credits">Credits and reuse</h2>
          <p>
            This site&apos;s source code is published under the MIT license. The
            self-hosted Onest typeface is distributed under the{" "}
            <a href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/fonts/onest-OFL.txt`}>
              SIL Open Font License 1.1
            </a>. Check
            each linked repository for its own license terms before reusing
            code, maps, or written guides.
          </p>
        </section>

        <section className="notice-section" aria-labelledby="related">
          <h2 id="related">Linked tools and external sites</h2>
          <p>
            <a
              href="https://larpees.github.io/Localiento/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Localiento
            </a>{" "}
            and{" "}
            <a
              href="https://larpees.github.io/Buklat/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Buklat
            </a>{" "}
            are related Larpees projects with their own content, terms, and
            notices. Links to GitHub and other external websites follow those
            services&apos; policies.
          </p>
        </section>

        <section className="notice-section" aria-labelledby="questions">
          <h2 id="questions">Questions and corrections</h2>
          <p>
            See the{" "}
            <Link href="/privacy/#contact">privacy and corrections contact</Link>{" "}
            for requests concerning this site or published directory entries.
          </p>
        </section>

        <nav className="notice-nav" aria-label="Related pages">
          <Link href="/">Larpees hub</Link>
          <Link href="/privacy/">Privacy notice</Link>
          <a
            href="https://github.com/Larpees"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub Organization
          </a>
        </nav>
      </main>
    </div>
  );
}
