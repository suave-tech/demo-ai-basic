import Link from "next/link";
import { Badge } from "@/components/atoms/Badge";

interface DemoHeaderProps {
  demoNumber: number;
  title: string;
  subtitle: string;
}

export function DemoHeader({ demoNumber, title, subtitle }: DemoHeaderProps) {
  return (
    <>
      <Link
        href="/"
        className="text-sm text-brand-400 hover:text-brand-500 hover:underline mb-6 block"
      >
        &larr; Back to demos
      </Link>
      <div className="mb-6">
        <Badge>Demo {demoNumber}</Badge>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">{title}</h1>
        <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
      </div>
    </>
  );
}
