import Link from "next/link";

interface DemoHeaderProps {
  title: string;
  subtitle: string;
}

export function DemoHeader({ title, subtitle }: DemoHeaderProps) {
  return (
    <>
      <Link
        href="/"
        className="text-sm text-brand-400 hover:text-brand-500 hover:underline mb-6 block"
      >
        &larr; Back to demos
      </Link>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
      </div>
    </>
  );
}
