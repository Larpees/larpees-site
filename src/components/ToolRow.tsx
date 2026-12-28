import type { LarpeesTool } from "@/data/tools";
import { ToolIcon } from "./ToolIcon";

interface ToolRowProps {
  tool: LarpeesTool;
  isClone?: boolean;
}

export function ToolRow({ tool, isClone = false }: ToolRowProps) {
  const linkTabIndex = isClone ? -1 : undefined;

  return (
    <li
      className="tool-row"
      data-cat={tool.category}
      data-name={tool.name}
      data-slug={tool.slug}
      data-clone={isClone ? "true" : undefined}
      aria-hidden={isClone ? true : undefined}
    >
      <div className="tool-content">
        <div className="tool-head">
          <ToolIcon slug={tool.slug} name={tool.name} />
          <div className="tool-info">
            <h2>{tool.name}</h2>
            <p>{tool.summary}</p>
            <div className="tool-meta">{tool.metaLine}</div>
          </div>
        </div>
      </div>
      <div className="tool-actions">
        <a
          className="source-link"
          href={tool.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={linkTabIndex}
        >
          Source
        </a>
        <a
          className="btn btn-primary"
          href={tool.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={linkTabIndex}
        >
          Open {tool.name}
        </a>
      </div>
    </li>
  );
}
