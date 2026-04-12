interface TagProps {
  children: React.ReactNode;
}

export function Tag({ children }: TagProps) {
  return (
    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-brand-50 text-brand-600">
      {children}
    </span>
  );
}
