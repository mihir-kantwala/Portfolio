"use client";

import { PERSONAL } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-4">
        <p className="font-mono text-xs text-[var(--muted)]">
          {new Date().getFullYear()} {PERSONAL.name} — Built with Next.js & GSAP
        </p>
        {/* <p className="font-mono text-xs text-[var(--muted)]">
          Designed & coded with ♥
        </p> */}
      </div>
    </footer>
  );
}
