import { ScrollReveal } from "./ScrollReveal";

interface PrincipleItem {
  title: string;
  description: string;
}

const PRINCIPLES: readonly PrincipleItem[] = [
  {
    title: "Open straight in your browser",
    description:
      "Every tool loads fast on phones and desktop browsers without installing native apps or creating an account.",
  },
  {
    title: "Built for practical student tasks",
    description:
      "Each project solves a real day-to-day problem, from finding a room between classes to setting up your first programming language.",
  },
  {
    title: "Public source and room to grow",
    description:
      "Every tool is built in the open on GitHub. New utilities join this central directory as soon as they ship.",
  },
] as const;

export function Principles() {
  return (
    <ScrollReveal
      id="about"
      className="principles"
      ariaLabel="How Larpees tools work"
    >
      <h2 className="sr-only">How Larpees tools work</h2>
      {PRINCIPLES.map((item) => (
        <div key={item.title} className="principle">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </ScrollReveal>
  );
}
