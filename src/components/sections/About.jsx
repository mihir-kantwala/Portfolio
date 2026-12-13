'use client';

import { useEffect, useRef } from 'react';
import { SKILLS } from '@/lib/data';
import {
  registerGSAPPlugins,
  revealSectionHeading,
  scrollFadeUp,
  staggerCards,
} from '@/lib/animations';

const SKILL_CATEGORIES = [
  { label: 'Frontend', skills: SKILLS.frontend, accent: 'var(--foreground)' },
  { label: 'Backend', skills: SKILLS.backend, accent: 'var(--foreground)' },
  {
    label: 'Tools & DevOps',
    skills: SKILLS.tools,
    accent: 'var(--foreground)',
  },
];

export default function About() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const bioRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    registerGSAPPlugins();

    revealSectionHeading(titleRef.current, subtitleRef.current);
    scrollFadeUp(bioRef.current, bioRef.current, { start: 'top 85%' });
    staggerCards(
      cardsRef.current,
      cardsRef.current.querySelectorAll('.skill-card'),
    );
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-28 md:py-36 px-6 border-t border-[var(--border)]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        {/* <span className="font-mono text-xs tracking-widest text-[var(--accent)] uppercase block mb-4">
          About
        </span> */}

        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-6">
          {/* <h2
            ref={titleRef}
            style={{ opacity: 0 }}
            className="font-display font-bold text-4xl md:text-6xl leading-tight max-w-lg"
          >
            About Me
          </h2> */}

          <h2
            ref={titleRef}
            style={{ opacity: 0 }}
            className="font-display font-bold text-4xl md:text-6xl leading-tight"
          >
            <span className=" text-[var(--accent)] ">About</span> Me
          </h2>

          {/* <p
            ref={subtitleRef}
            style={{ opacity: 0 }}
            className="text-[var(--muted)] text-base md:text-lg max-w-sm leading-relaxed"
          >
            I care deeply about the intersection of engineering and design —
            products that feel effortless to use, backed by resilient systems.
          </p> */}
        </div>

        {/* Bio block */}
        <div
          ref={bioRef}
          style={{ opacity: 0 }}
          className="grid md:grid-cols-5 gap-10 mb-10"
        >
          {/* Long bio copy */}
          <div className="md:col-span-3 space-y-4 text-[var(--foreground)] leading-relaxed">
            <p>
              Hi, I’m Mihir — a Full Stack Developer with hands-on experience
              building modern web applications. Over the past 7 months, I’ve
              worked on real-world projects using React, Node.js, and modern
              backend technologies to create responsive, scalable, and
              user-focused products.
            </p>
            <p>
              I continuously improving my technical skills across both frontend
              and backend development.I’ve worked on projects ranging from a
              blood bank management platform to an e-commerce application, where
              I gained experience in authentication, APIs, database management,
              and full-stack architecture.
            </p>
            <p className="text-[var(--muted)]">
              When I&apos;m not coding, you&apos;ll find me Mountain trekking,
              obsessing over coffee brewing, gaming at 2AM or Learning about new
              technologies.
            </p>
          </div>

          {/* Quick facts */}
          <div className="md:col-span-2 border-l border-[var(--border)] pl-14 space-y-5">
            {[
              { label: 'Location', value: 'Surat, Gujarat, IN' },
              { label: 'Availability', value: 'Open to offers' },
              { label: 'Focus', value: 'FullStack ' },
              { label: 'Education', value: 'B.tech Computer engineering' },
            ].map((item) => (
              <div key={item.label}>
                <div className="font-mono text-[10px] tracking-widest text-[var(--muted)] uppercase mb-1">
                  {item.label}
                </div>
                <div className="font-display font-medium text-sm">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skill cards */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.label}
              className="skill-card p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] group hover:border-[var(--accent)]/30 transition-colors duration-300"
              style={{ opacity: 0 }} /* GSAP will reveal these */
            >
              <h3
                className="font-display font-bold text-md text-[#ff5c1a] tracking-widest uppercase mb-2"
                style={{ color: cat.accent }}
              >
                {cat.label}
              </h3>
              <ul className="space-y-1   ml-3 ">
                {cat.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-sm">
                    <span
                      className="w-1 h-1 rounded-full flex-shrink-0"
                      style={{ background: cat.accent }}
                    />
                    <span className="font-mono text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors duration-200">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
