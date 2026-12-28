"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  TOOL_CATEGORIES,
  filterTools,
  type LarpeesTool,
  type ToolFilterCategory,
} from "@/data/tools";
import { ToolRow } from "./ToolRow";

interface ToolDirectoryProps {
  tools: readonly LarpeesTool[];
}

const INDICATOR_BASE_WIDTH = 56;

export function ToolDirectory({ tools }: ToolDirectoryProps) {
  const [activeCat, setActiveCat] = useState<ToolFilterCategory>("all");
  const [query, setQuery] = useState("");
  const tabRefs = useRef<Partial<Record<ToolFilterCategory, HTMLButtonElement | null>>>({});
  const indicatorRef = useRef<HTMLSpanElement | null>(null);

  const filteredTools = useMemo(
    () => filterTools(tools, activeCat, query),
    [tools, activeCat, query]
  );

  const updateIndicator = useCallback((category: ToolFilterCategory) => {
    const activeButton = tabRefs.current[category];
    const indicator = indicatorRef.current;
    if (!activeButton || !indicator) return;

    const scaleX = activeButton.offsetWidth / INDICATOR_BASE_WIDTH;
    indicator.style.transform = `translateX(${activeButton.offsetLeft}px) scaleX(${scaleX})`;
  }, []);

  useEffect(() => {
    updateIndicator(activeCat);

    const handleResize = () => updateIndicator(activeCat);
    window.addEventListener("resize", handleResize);

    let cancelled = false;
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          updateIndicator(activeCat);
        }
      });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("resize", handleResize);
    };
  }, [activeCat, updateIndicator]);

  return (
    <section
      id="tools"
      className="stage-section enter-5"
      aria-label="Published Larpees tools"
    >
      <div className="stage-bar">
        <div
          className="stage-tabs"
          id="stage-tabs"
          role="group"
          aria-label="Filter by category"
        >
          {TOOL_CATEGORIES.map((tab) => (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              className="tab-btn"
              type="button"
              data-cat={tab.id}
              aria-pressed={activeCat === tab.id}
              onClick={() => setActiveCat(tab.id)}
            >
              {tab.label}
            </button>
          ))}
          <span
            ref={indicatorRef}
            className="tab-indicator"
            id="tab-indicator"
            aria-hidden="true"
          />
        </div>

        <div className="stage-right">
          <input
            id="tool-search"
            className="search-input"
            type="search"
            placeholder="Filter tools..."
            aria-label="Filter Larpees tools"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      {filteredTools.length > 0 && (
        <ul
          className="tool-list view-list"
          id="tool-list"
          aria-label="Projects list"
        >
          {filteredTools.map((tool) => (
            <ToolRow key={tool.slug} tool={tool} />
          ))}
        </ul>
      )}

      <div
        className={filteredTools.length === 0 ? "empty-state" : "sr-only"}
        id="empty-state"
        role="status"
        aria-live="polite"
      >
        {filteredTools.length === 0
          ? "No published tools match that filter."
          : ""}
      </div>
    </section>
  );
}
