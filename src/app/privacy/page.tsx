import type { Metadata } from "next";
import Link from "next/link";
import { LarpeesMark } from "@/components/LarpeesMark";

export const metadata: Metadata = {
  title: "Privacy notice | Larpees",
  description:
    "How Larpees handles browser filtering, fonts, hosting data, external links, and contact requests.",
};

export default function PrivacyPage() {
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
            <Link href="/terms/">Terms of use</Link>
          </nav>
          <div className="header-cta">
            <Link className="btn btn-secondary btn-sm" href="/">
              Back to hub
            </Link>
          </div>
        </header>
      </div>

      <main id="main-content" className="notice-main">
        <h1>Privacy notice</h1>
        <p className="notice-updated">
          Last updated <time dateTime="2026-12-28">December 28, 2026</time>
        </p>
        <p className="notice-intro">
          Larpees is an independent open-source directory for student-built
          projects. This notice explains how the central landing page handles
          browsing activity, local assets, hosting data, and contact emails.
        </p>

        <section className="notice-section" aria-labelledby="browsing">
          <h2 id="browsing">Your browsing and filter activity</h2>
          <p>
            Category selections and search text are processed strictly inside
            your browser. This hub does not send filter queries to an analytics
            service, tracking script, or remote API, and filter state resets
            when the page reloads.
          </p>
          <p>
            This site includes no advertising, no analytics scripts, no sign-in
            forms, no app cookies, and no app-managed browser storage. Your
            browser may cache ordinary static files. The Onest font is
            self-hosted with the site rather than requested from an external
            font service.
          </p>
        </section>

        <section className="notice-section" aria-labelledby="hosting">
          <h2 id="hosting">Hosting and technical information</h2>
          <p>
            Local previews run on your own device and do not send page requests
            to GitHub Pages.
          </p>
          <p>
            When published on GitHub Pages, GitHub receives the technical
            requests needed to deliver site files. GitHub states that it logs
            and stores visitors&apos; IP addresses for security purposes,
            including visits made without signing in. See{" "}
            <a
              href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Pages data collection
            </a>
            .
          </p>
          <p>
            Larpees does not operate a visitor-log database. GitHub controls its
            own technical data handling and retention under the{" "}
            <a
              href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub Privacy Statement
            </a>
            .
          </p>
        </section>

        <section className="notice-section" aria-labelledby="external">
          <h2 id="external">Linked projects and other websites</h2>
          <p>
            Opening Localiento, Buklat, or GitHub takes you to those projects
            and services. Each linked site has its own storage behavior and
            privacy notice.
          </p>
        </section>

        <section
          id="contact"
          className="notice-section"
          aria-labelledby="contact-heading"
        >
          <h2 id="contact-heading">
            Questions, corrections, and privacy requests
          </h2>
          <p>
            For directory corrections, removal requests, or privacy questions,
            email the maintainer at{" "}
            <a href="mailto:jeraldabihaypascual@gmail.com">
              jeraldabihaypascual@gmail.com
            </a>{" "}
            with the project name and details needed to review your request.
          </p>
          <p>
            If you send an email, we receive your sender address and message
            through Gmail and use them only to review and respond to your
            request. This site has no upload or message form. Please avoid
            sending student records, passwords, or private information that is
            unnecessary for your request.
          </p>
          <p>
            For information about privacy rights in the Philippines, see the{" "}
            <a
              href="https://privacy.gov.ph/the-right-to-be-informed/"
              target="_blank"
              rel="noopener noreferrer"
            >
              National Privacy Commission&apos;s right-to-be-informed guidance
            </a>
            .
          </p>
        </section>

        <section className="notice-section" aria-labelledby="changes">
          <h2 id="changes">Changes to this notice</h2>
          <p>
            We will update this notice whenever the site&apos;s data handling,
            hosting, or third-party assets change. The date at the top marks the
            current version.
          </p>
        </section>

        <nav className="notice-nav" aria-label="Related pages">
          <Link href="/">Larpees hub</Link>
          <Link href="/terms/">Terms of use</Link>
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
