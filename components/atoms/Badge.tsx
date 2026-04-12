interface BadgeProps {
  children: React.ReactNode;
  variant?: "brand" | "success" | "warning" | "danger";
  size?: "sm" | "md";
}

const variants = {
  brand: "bg-brand-100 text-brand-700",
  success: "bg-green-100 text-green-700",
  warning: "bg-amber-100 text-amber-700",
  danger: "bg-red-100 text-red-700",
};

const sizes = {
  sm: "text-xs px-2 py-0.5",
  md: "text-xs px-2.5 py-1",
};

export function Badge({ children, variant = "brand", size = "md" }: BadgeProps) {
  return (
    <span className={`font-semibold rounded-full ${variants[variant]} ${sizes[size]}`}>
      {children}
    </span>
  );
}
