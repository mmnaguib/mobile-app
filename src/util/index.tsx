import { useState } from "react";

export default function ReadMoreText({ text = "", limit = 50 }) {
  const [expanded, setExpanded] = useState(false);

  const isLong = text.length > limit;
  const displayedText = expanded ? text : text.slice(0, limit);

  return (
    <div>
      <p className="text-gray-700">
        {displayedText}
        {!expanded && isLong && "…"}
      </p>
      {isLong && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-blue-600 text-sm mt-1"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}
