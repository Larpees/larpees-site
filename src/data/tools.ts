export type ToolStatus = "live" | "in-development" | "archived";
export type ToolCategory = "campus" | "guides" | "org-tools";
export type ToolFilterCategory = "all" | "campus" | "guides";

export interface LarpeesTool {
  slug: string;
  name: string;
  summary: string;
  metaLine: string;
  category: ToolCategory;
  status: ToolStatus;
  liveUrl: string;
  repoUrl: string;
  iconPath: string;
  keywords: readonly string[];
}

export interface ToolCategoryTab {
  id: ToolFilterCategory;
  label: string;
}

export const TOOL_CATEGORIES: readonly ToolCategoryTab[] = [
  { id: "all", label: "All tools" },
  { id: "campus", label: "Campus" },
  { id: "guides", label: "Guides" },
] as const;

export const TOOLS: readonly LarpeesTool[] = [
  {
    slug: "localiento",
    name: "Localiento",
    summary:
      "Interactive schematic map of Bulacan State University's Sarmiento campus. Search buildings, room numbers, bathrooms, and floor directories across four views.",
    metaLine:
      "Campus map. Works on phone and desktop. Free with no account required.",
    category: "campus",
    status: "live",
    liveUrl: "https://larpees.github.io/Localiento/",
    repoUrl: "https://github.com/Larpees/Localiento",
    iconPath: "/icons/localiento.svg",
    keywords: [
      "localiento",
      "campus",
      "map",
      "rooms",
      "buildings",
      "floors",
      "bathrooms",
      "bulsu",
      "sarmiento",
    ],
  },
  {
    slug: "buklat",
    name: "Buklat",
    summary:
      "Student-written starter guide for incoming IT and Data Science students. Set up Java, understand core fundamentals, and follow practice checklists.",
    metaLine:
      "Study guide. Saves progress locally in your browser. MIT open source.",
    category: "guides",
    status: "live",
    liveUrl: "https://larpees.github.io/Buklat/",
    repoUrl: "https://github.com/Larpees/Buklat",
    iconPath: "/icons/buklat.svg",
    keywords: [
      "buklat",
      "guide",
      "incoming",
      "it",
      "data",
      "science",
      "java",
      "fundamentals",
      "checklists",
      "resources",
    ],
  },
] as const;

export function filterTools(
  tools: readonly LarpeesTool[],
  category: ToolFilterCategory,
  query: string
): LarpeesTool[] {
  const normalizedQuery = query.trim().toLowerCase();

  return tools.filter((tool) => {
    const categoryMatches = category === "all" || tool.category === category;
    if (!categoryMatches) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      tool.name,
      tool.summary,
      tool.metaLine,
      ...tool.keywords,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}
