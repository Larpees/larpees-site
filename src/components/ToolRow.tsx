import type { LarpeesTool } from "@/data/tools";
import { ToolIcon } from "./ToolIcon";

interface ToolRowProps {
  tool: LarpeesTool;
}

export function ToolRow({ tool }: ToolRowProps) {
  return (
    <li className="tool-row" data-cat={tool.category} data-name={tool.name}>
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
        >
          Source
        </a>
        <a
          className="btn btn-primary"
          href={tool.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open {tool.name}
        </a>
      </div>
    </li>
  );
}
