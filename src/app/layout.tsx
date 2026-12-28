import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Larpees | Open-source student tools",
  description:
    "The open-source corner for class projects, useful tools, and ideas that made it out of our group chat.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
