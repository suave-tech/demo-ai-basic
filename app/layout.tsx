import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "STS — AI Business Automation",
  description: "AI-powered automation demos for senior living and accounting",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        {/* Nav */}
        <header className="bg-zinc-950 border-b border-zinc-800 px-6 py-3">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* biome-ignore lint/performance/noImgElement: logo */}
              <img src="/suave-tech.png" alt="Suave Tech Solutions" className="h-8 w-8" />
              <div className="flex items-baseline gap-0.5">
                <span className="text-white font-bold text-xl tracking-tight">STS</span>
                <span className="text-indigo-400 font-bold text-xl">.</span>
              </div>
              <span className="text-zinc-600">|</span>
              <span className="text-sm text-zinc-400">Demo Preview</span>
            </div>
            <span className="text-xs bg-indigo-950 text-indigo-300 border border-indigo-800 px-3 py-1 rounded-full font-medium">
              April 24, 2026 Client Demo
            </span>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-6 py-10">{children}</main>
      </body>
    </html>
  );
}
