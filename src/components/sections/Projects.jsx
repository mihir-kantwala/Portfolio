'use client';

import { useEffect, useRef } from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/lib/data';
import {
  registerGSAPPlugins,
  revealSectionHeading,
  staggerCards,
} from '@/lib/animations';
import ThreeScene from '@/components/ui/ThreeScene';

export default function Projects() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    registerGSAPPlugins();

    revealSectionHeading(titleRef.current);
    staggerCards(
      gridRef.current,
      gridRef.current.querySelectorAll('.project-card'),
    );
  }, []);

  const featured = PROJECTS.filter((p) => p.featured);
  const others = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-28 md:py-36 px-6 border-t border-[var(--border)] overflow-hidde"
    >
      <ThreeScene />

      <div className="max-w-6xl mx-auto overflow-hidde">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16">
          <div>
            {/* <span className="font-mono text-xs tracking-widest text-[var(--accent)] uppercase block mb-4">
              Projects
            </span> */}
            <h2
              ref={titleRef}
              style={{ opacity: 0 }}
              className="font-display font-bold text-4xl md:text-6xl leading-tight"
            >
              <span className=" text-[var(--accent)] ">Project</span> work
            </h2>
          </div>
          <div className="flex flex-col items-end">
            <a
              href="https://github.com/mihir-kantwala"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-200 group"
            >
              View all on GitHub
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
              />
            </a>
            <p className=" font-mono text-xs text-[var(--muted)]">
              for repositories access email me
            </p>
          </div>
        </div>

        {/* Featured projects — large cards */}
        <div ref={gridRef} className="space-y-5 mb-5">
          {/* Row 1: 3 featured cards in equal grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featured.map((project) => (
              <ProjectCard key={project.id} project={project} large />
            ))}
          </div>

          {/* Row 2: smaller cards for others */}
          {others.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {others.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── ProjectCard ────────────────────────────────────────────────────────────
function ProjectCard({ project, large = false }) {
  return (
    <div
      className={`project-card group relative flex flex-col bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden hover:border-[var(--accent)]/40 transition-all duration-300 hover:shadow-lg ${
        large ? 'p-7 min-h-64' : 'p-6 min-h-48'
      }`}
      style={{ opacity: 0 }} /* GSAP reveals these */
    >
      {/* Project number — decorative */}
      <span className="font-mono text-[10px] tracking-widest text-[var(--muted)] mb-4 block">
        {project.id}
      </span>

      {/* Title */}
      <h3
        className={`font-display font-bold leading-tight mb-3 group-hover:text-[var(--accent)] transition-colors duration-200 ${
          large ? 'text-xl' : 'text-lg'
        }`}
      >
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-[var(--muted)] text-sm leading-relaxed flex-1 mb-5">
        {project.description}
      </p>

      {/* Tech stack pills */}
      <div className="flex flex-wrap gap-2 mb-5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="font-mono text-[10px] tracking-wide px-2.5 py-1 rounded-full border border-[var(--border)] text-[var(--muted)]"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex items-center gap-4 mt-auto">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--foreground)] bg-red-500 py-1 px-2 border rounded-2xl hover:bg-red-700 transition-colors duration-200 "
            aria-label={`View ${project.title} live`}
          >
            <ExternalLink size={12} />
            Live demo
          </a>
        )}

        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-200"
          aria-label={`View ${project.title} source code`}
        >
          <Github size={12} />
          Github Code
        </a>
      </div>

      {/* Hover accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-[var(--accent)] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
    </div>
  );
}
