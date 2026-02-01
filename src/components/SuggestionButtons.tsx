"use client";

interface SuggestionButtonsProps {
  suggestions: string[];
  onSuggest?: (suggestion: string) => void;
}

export default function SuggestionButtons({
  suggestions,
  onSuggest,
}: Readonly<SuggestionButtonsProps>) {
  return (
    <div className="flex flex-wrap gap-2">
      {suggestions.map((suggestion) => (
        <button
          key={suggestion}
          onClick={() => onSuggest?.(suggestion)}
          className="px-3 py-1 bg-blue-100 text-blue-700 border border-blue-300 rounded-full text-xs hover:bg-blue-200 transition-colors"
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
}
