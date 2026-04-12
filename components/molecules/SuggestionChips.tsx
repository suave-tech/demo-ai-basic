interface SuggestionChipsProps {
  chips: string[];
  onSelect: (chip: string) => void;
}

export function SuggestionChips({ chips, onSelect }: SuggestionChipsProps) {
  return (
    <div className="px-3 py-2 bg-gray-50 border-t border-gray-100 flex flex-wrap gap-1.5">
      {chips.map((chip) => (
        <button
          type="button"
          key={chip}
          onClick={() => onSelect(chip)}
          className="text-xs bg-white border border-gray-200 text-gray-600 px-2.5 py-1 rounded-full hover:border-brand-300 hover:text-brand-600 transition-colors"
        >
          {chip}
        </button>
      ))}
    </div>
  );
}
