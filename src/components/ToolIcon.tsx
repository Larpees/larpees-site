interface ToolIconProps {
  slug: string;
  name: string;
}

export function ToolIcon({ slug, name }: ToolIconProps) {
  if (slug === "localiento") {
    return (
      <span
        className="icon-tile tile-row logo-localiento"
        role="img"
        aria-label={`${name} icon`}
      >
        <svg viewBox="0 0 192 192" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="192" height="192" fill="#edeeee" />
          <path
            d="M34 76 75 62 117 78 158 64 V139 L117 153 75 137 34 151 Z"
            fill="#f8f8f8"
            stroke="#25272a"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M75 62 V137 M117 78 V153"
            fill="none"
            stroke="#25272a"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <g className="loc-gear">
            <path
              d="M87 31 H105 L108 41 116 45 126 42 135 58 128 66 V74 L135 82 126 98 116 95 108 99 105 109 H87 L84 99 76 95 66 98 57 82 64 74 V66 L57 58 66 42 76 45 84 41 Z"
              fill="#8c1420"
              stroke="#edeeee"
              strokeWidth="6"
              strokeLinejoin="round"
            />
          </g>
          <circle cx="96" cy="70" r="23" fill="#f8f8f8" />
          <g className="loc-needle">
            <path d="M108 51 102 76 84 89 90 64 Z" fill="#25272a" />
            <path d="M108 51 102 76 90 64 Z" fill="#8c1420" />
          </g>
        </svg>
      </span>
    );
  }

  if (slug === "buklat") {
    return (
      <span
        className="icon-tile tile-row logo-buklat"
        role="img"
        aria-label={`${name} icon`}
      >
        <svg viewBox="0 0 192 192" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="192" height="192" fill="#f5f0e6" />
          <g className="buk-book">
            <path
              d="M96 58 C78 44 56 42 34 49 V137 C56 131 78 136 96 150 C114 136 136 131 158 137 V49 C136 42 114 44 96 58 Z M96 58 V150"
              fill="none"
              stroke="#1c1c1b"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M50 71 Q67 69 80 78 M112 78 Q125 69 142 71"
              fill="none"
              stroke="#1c1c1b"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>
          <g className="buk-ribbon">
            <path
              d="M28 129 C53 118 77 124 103 114 S143 97 163 91"
              fill="none"
              stroke="#e43c2b"
              strokeWidth="14"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </span>
    );
  }

  return (
    <span className="icon-tile tile-row" role="img" aria-label={`${name} icon`}>
      <svg viewBox="0 0 192 192" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="192" height="192" fill="#18181f" />
        <text
          x="96"
          y="114"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="76"
          fontWeight="700"
          fontFamily="Onest, system-ui, sans-serif"
        >
          {name.slice(0, 1).toUpperCase()}
        </text>
      </svg>
    </span>
  );
}
