'use client';

import { useEffect, useRef } from 'react';
import { EXPERIENCE } from '@/lib/data';
import {
  registerGSAPPlugins,
  revealSectionHeading,
  timelineReveal,
} from '@/lib/animations';

export default function Experience() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    registerGSAPPlugins();

    revealSectionHeading(titleRef.current);
    timelineReveal(
      Array.from(timelineRef.current.querySelectorAll('.timeline-item')),
    );
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-28 md:py-36 px-6 border-t border-[var(--border)]"
    >
      <div className="max-w-6xl mx-auto">
        <span className="font-mono text-xs tracking-widest text-[var(--accent)] uppercase block mb-4">
          Experience
        </span>

        <h2
          ref={titleRef}
          style={{ opacity: 0 }}
          className="font-display font-bold text-4xl md:text-6xl leading-tight mb-12 md:mb-10"
        >
          Where I&apos;ve worked
        </h2>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Vertical center line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-[var(--border)] md:-translate-x-1/2" />

          <div className="space-y-12">
            {EXPERIENCE.map((item, i) => {
              const isEven = i % 2 === 0;

              return (
                <div
                  key={`${item.company}-${i}`}
                  className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12"
                  style={{ opacity: 1 }}
                >
                  {/* LEFT SIDE */}
                  <div
                    className={`
              ${isEven ? 'md:text-right md:pr-16' : ''}
            `}
                  >
                    {isEven && (
                      <div className="pl-14 md:pl-0">
                        <span className="font-mono text-[10px] tracking-widest text-[var(--muted)] uppercase block mb-2">
                          {item.period}
                        </span>

                        <h3 className="font-display font-bold text-xl mb-1">
                          {item.role}
                        </h3>

                        <p className="font-mono text-sm text-[var(--accent)] mb-4">
                          {item.company}
                        </p>

                        <p className="text-[var(--muted)] text-sm leading-relaxed max-w-md mb-4 md:ml-auto">
                          {item.description}
                        </p>

                        <div className="flex flex-wrap gap-2 md:justify-end">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-[10px] tracking-wide px-2.5 py-1 rounded-full border border-[var(--border)] text-[var(--muted)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* RIGHT SIDE */}
                  <div className={`${!isEven ? 'md:pl-16' : ''}`}>
                    {!isEven && (
                      <div className="pl-14 md:pl-0">
                        <span className="font-mono text-[10px] tracking-widest text-[var(--muted)] uppercase block mb-2">
                          {item.period}
                        </span>

                        <h3 className="font-display font-bold text-xl mb-1">
                          {item.role}
                        </h3>

                        <p className="font-mono text-sm text-[var(--accent)] mb-4">
                          {item.company}
                        </p>

                        <p className="text-[var(--muted)] text-sm leading-relaxed max-w-md mb-4">
                          {item.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-[10px] tracking-wide px-2.5 py-1 rounded-full border border-[var(--border)] text-[var(--muted)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Timeline dot */}
                  <div className="absolute left-6 md:left-1/2 top-2 w-3 h-3 rounded-full bg-[var(--accent)] md:-translate-x-1/2 -translate-x-1/2 z-10" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
