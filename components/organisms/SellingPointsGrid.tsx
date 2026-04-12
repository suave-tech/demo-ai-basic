interface SellingPointsGridProps {
  points: [string, string][];
}

export function SellingPointsGrid({ points }: SellingPointsGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 mt-6">
      {points.map(([icon, text]) => (
        <div
          key={text}
          className="bg-brand-50 border border-brand-100 rounded-xl p-4 flex items-start gap-3"
        >
          <span className="text-lg">{icon}</span>
          <span className="text-sm text-brand-800">{text}</span>
        </div>
      ))}
    </div>
  );
}
