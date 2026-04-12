import { Button } from "@/components/atoms/Button";

interface CtaSectionProps {
  title: string;
  subtitle: string;
  buttonText: string;
}

export function CtaSection({ title, subtitle, buttonText }: CtaSectionProps) {
  return (
    <div className="mt-8 bg-surface-dark rounded-2xl p-6 text-center">
      <p className="text-white font-semibold mb-1">{title}</p>
      <p className="text-gray-400 text-sm mb-4">{subtitle}</p>
      <Button>{buttonText}</Button>
    </div>
  );
}
