'use client';

import { useEffect, useRef } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { PERSONAL } from '@/lib/data';
import { heroEntrance, registerGSAPPlugins } from '@/lib/animations';
import ThreeScene from '@/components/ui/ThreeScene';

export default function Hero() {
  const eyebrowRef = useRef(null);
  const headingRef = useRef(null);
  const taglineRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    registerGSAPPlugins();

    heroEntrance(
      [
        eyebrowRef.current,
        headingRef.current,
        taglineRef.current,
        ctaRef.current,
      ],
      { delay: 0.3, stagger: 0.13, y: 36, duration: 0.9 },
    );
  }, []);

  const scrollTo = (selector) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 pb-16 px-6 overflow-hidden"
    >
      {/*
       * ── Three.js Particle Network ───────────────────────────
       * Fills the full section behind all content (position:absolute inset-0).
       * ~120 drifting particles connected by thin accent-coloured lines.
       * Mouse movement adds a subtle camera parallax tilt.
       * Transparent WebGL background so the page bg shows through.
       * Loaded dynamically (import('three')) to keep the initial bundle lean.
       */}
      <ThreeScene />

      {/* ── Main content (sits above the canvas via relative z) ── */}
      <div className="relative max-w-6xl mx-auto w-full">
        {/* Eyebrow label */}
        <span
          ref={eyebrowRef}
          style={{ opacity: 0 }}
          className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[var(--accent)] uppercase mb-8"
        >
          <span className="w-8 h-px bg-[var(--accent)]" />
          Available for work
        </span>

        {/* Main heading */}
        <h1
          ref={headingRef}
          style={{ opacity: 0 }}
          className="font-display font-bold text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight mb-8 max-w-4xl"
        >
          {PERSONAL.name}
          <br />
          <span className="text-[var(--accent)] italic font-[Instrument_Serif,serif]">
            {PERSONAL.title}
          </span>
        </h1>

        {/* Tagline */}
        <p
          ref={taglineRef}
          style={{ opacity: 0 }}
          className="text-[var(--muted)] text-lg md:text-xl max-w-3xl leading-relaxed mb-12"
        >
          {PERSONAL.tagline}
        </p>

        {/* CTA Buttons */}
        <div
          ref={ctaRef}
          style={{ opacity: 0 }}
          className="flex flex-wrap items-center gap-4"
        >
          <button
            onClick={() => scrollTo('#projects')}
            className="group inline-flex items-center gap-2 px-7 py-3.5 bg-[var(--foreground)] text-[var(--background)] font-display font-semibold text-sm rounded-full hover:bg-[var(--accent)] transition-colors duration-300"
          >
            View Projects
            <ArrowRight
              size={15}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </button>

          <button
            onClick={() => scrollTo('#contact')}
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-[var(--border)] font-display font-semibold text-sm rounded-full hover:border-[var(--foreground)] transition-colors duration-200"
          >
            Contact Me
          </button>

          <a
            href="/MihirKantwala_Full-Stack_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-200 ml-2"
          >
            <Download size={13} />
            Resume
          </a>
        </div>

        {/* Scroll indicator */}
        {/* <div
          ref={scrollIndicatorRef}
          style={{ opacity: 0 }}
          className="absolute bottom-0 right-0 hidden md:flex flex-col items-center gap-3"
        >
          <span className="font-mono text-[10px] tracking-widest text-[var(--muted)] rotate-90 origin-center translate-x-6">
            scroll
          </span>
          <div className="w-px h-16 bg-gradient-to-b from-transparent to-[var(--muted)] opacity-40" />
        </div> */}
      </div>

      {/* ── Stats row ──────────────────────────────────────── */}
      {/* <div className="absolute bottom-10 left-6 md:left-auto md:right-6 md:bottom-16 hidden md:flex gap-12">
        {[
          { value: '6 months', label: 'fullstack internship' },
          { value: '2', label: 'Major Projects' },
          { value: '10k+', label: 'Users Reached' },
        ].map((stat) => (
          <div key={stat.label} className="text-right">
            <div className="font-display font-bold text-3xl text-[var(--accent)]">
              {stat.value}
            </div>
            <div className="font-mono text-[10px] tracking-widest text-[var(--muted)] uppercase mt-0.5">
              {stat.label}
            </div>
          </div>
        ))}
      </div> */}
    </section>
  );
}
