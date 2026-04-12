interface BusinessOption {
  key: string;
  label: string;
  icon?: string;
}

interface BusinessSwitcherProps {
  options: BusinessOption[];
  activeKey: string;
  onSelect: (key: string) => void;
  label?: string;
}

export function BusinessSwitcher({
  options,
  activeKey,
  onSelect,
  label = "Choose a business type",
}: BusinessSwitcherProps) {
  return (
    <div className="mb-4">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">{label}</p>
      <div className="flex gap-2 flex-wrap">
        {options.map((opt) => (
          <button
            type="button"
            key={opt.key}
            onClick={() => onSelect(opt.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all ${
              activeKey === opt.key
                ? "border-brand-300 bg-brand-50 text-brand-700"
                : "border-gray-200 text-gray-600 hover:border-gray-300"
            }`}
          >
            {opt.icon && <span>{opt.icon}</span>}
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
