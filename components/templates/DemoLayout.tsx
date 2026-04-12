import { DemoHeader } from "@/components/molecules/DemoHeader";

interface DemoLayoutProps {
  title: string;
  subtitle: string;
  maxWidth?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

const widths = {
  sm: "max-w-2xl",
  md: "max-w-3xl",
  lg: "max-w-4xl",
};

export function DemoLayout({ title, subtitle, maxWidth = "md", children }: DemoLayoutProps) {
  return (
    <div className={`${widths[maxWidth]} mx-auto`}>
      <DemoHeader title={title} subtitle={subtitle} />
      {children}
    </div>
  );
}
