interface LoadingStateProps {
  title: string;
  subtitle?: string;
}

export function LoadingState({ title, subtitle }: LoadingStateProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm text-center">
      <div className="text-4xl mb-4 animate-pulse">&#x1F916;</div>
      <h2 className="text-lg font-semibold">{title}</h2>
      {subtitle && <p className="text-sm text-gray-400 mt-2">{subtitle}</p>}
      <div className="mt-6 h-2 bg-gray-100 rounded-full overflow-hidden max-w-xs mx-auto">
        <div className="h-2 bg-brand-400 rounded-full animate-pulse w-3/4" />
      </div>
    </div>
  );
}
