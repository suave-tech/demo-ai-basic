import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "STS. \u2014 AI Business Automation",
  description: "AI-powered automation demos for senior living, accounting, and more",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-surface-light text-gray-900 antialiased font-sans">
        {/* Nav */}
        <header className="bg-surface-dark border-b border-zinc-800 px-6 py-3">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* biome-ignore lint/performance/noImgElement: logo */}
              <img src="/suave-tech.png" alt="Suave Tech Solutions" className="h-8 w-8" />
              <div className="flex items-baseline gap-0.5">
                <span className="text-white font-bold text-xl tracking-tight">STS</span>
                <span className="text-brand-400 font-bold text-xl">.</span>
              </div>
            </div>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-6 py-10">{children}</main>
      </body>
    </html>
  );
}
