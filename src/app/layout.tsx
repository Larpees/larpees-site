import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Larpees | Open-source student tools",
  description:
    "Larpees is the open-source corner for class projects, useful tools, and ideas that made it out of our group chat.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050506",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <div className="scroll-blur-top" aria-hidden="true" />
        <div className="scroll-fade-bottom" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
