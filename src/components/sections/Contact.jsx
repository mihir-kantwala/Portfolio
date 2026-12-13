"use client";

import { useEffect, useRef, useState } from "react";
import { Github, Linkedin, Send, ArrowUpRight } from "lucide-react";
import { PERSONAL } from "@/lib/data";
import {
  registerGSAPPlugins,
  revealSectionHeading,
  scrollFadeUp,
  magneticHover,
} from "@/lib/animations";
import ThreeScene from "@/components/ui/ThreeScene";

const SOCIAL_LINKS = [
  { label: "GitHub", href: PERSONAL.github, icon: Github },
  { label: "LinkedIn", href: PERSONAL.linkedin, icon: Linkedin },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const formRef = useRef(null);
  const socialRef = useRef(null);

  // Social icon button refs for magnetic hover effect
  const socialButtonRefs = useRef([]);

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    registerGSAPPlugins();

    revealSectionHeading(titleRef.current, subtitleRef.current);
    scrollFadeUp(formRef.current, formRef.current, { start: "top 82%" });
    scrollFadeUp(socialRef.current, socialRef.current, {
      start: "top 88%",
      delay: 0.1,
    });

    // Social icons follow the cursor slightly while hovered
    const cleanups = socialButtonRefs.current
      .filter(Boolean)
      .map((el) => magneticHover(el, 5));

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSending(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setSubmitted(true);
      setFormState({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      setErrorMessage(error.message);
    } finally {
      setSending(false);
    }
  };

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-28 md:py-36 px-6 border-t border-[var(--border)] overflow-hidden"
    >
      <ThreeScene />

      <div className="max-w-6xl mx-auto z-10">
        <span className="font-mono text-xs tracking-widest text-[var(--accent)] uppercase block mb-4">
          Contact
        </span>

        {/* Big CTA heading */}
        <div className="mb-20">
          <h2
            ref={titleRef}
            style={{ opacity: 0 }}
            className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-tight mb-6"
          >
            Let&apos;s build
            <br />
            <span className="italic font-[Instrument_Serif,serif] text-[var(--accent)]">
              something Together.
            </span>
          </h2>
          <p
            ref={subtitleRef}
            style={{ opacity: 0 }}
            className="text-[var(--muted)] text-lg max-w-md"
          >
            I&apos;m open to full-time roles, freelance projects, and
            interesting conversations. Drop me a line.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-14">
          {/* Contact form — 3 cols */}
          <div ref={formRef} style={{ opacity: 0 }} className="md:col-span-3">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="w-12 h-12 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/20 flex items-center justify-center mx-auto mb-4">
                  <Send size={18} className="text-[var(--accent)]" />
                </div>
                <h3 className="font-display font-bold text-xl mb-2">
                  Message sent!
                </h3>
                <p className="text-[var(--muted)] text-sm">
                  Thanks for reaching out. I&apos;ll get back to you within 24
                  hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 ">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 min-w-0">
                  <div>
                    <label className="font-mono text-[10px] tracking-widest text-[var(--muted)] uppercase block mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className="w-full min-w-0 bg-[var(--card)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm font-mono placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] tracking-widest text-[var(--muted)] uppercase block mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="w-full min-w-0 bg-[var(--card)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm font-mono placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono text-[10px] tracking-widest text-[var(--muted)] uppercase block mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Describe your idea, requirements, or challenges"
                    className="w-full min-w-0 bg-[var(--card)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm font-mono placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors duration-200 resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 sm:items-center min-w-0">
                  <button
                    type="submit"
                    disabled={sending}
                    className="group inline-flex justify-center items-center gap-2 px-7 py-3.5 bg-[var(--foreground)] text-[var(--background)] font-display font-semibold text-sm rounded-full hover:bg-[var(--accent)] transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed w-full sm:w-auto"
                  >
                    {sending ? "Sending..." : "Send Message"}

                    <Send
                      size={14}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                    />
                  </button>

                  {errorMessage && (
                    <p className="text-sm text-red-400 font-mono inline-flex items-center justify-center sm:justify-start px-5 py-3 border border-red-800 bg-[#ff000027] rounded-xl w-full sm:w-auto break-words">
                      {errorMessage}
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>

          {/* Social links + email — 2 cols */}
          <div
            ref={socialRef}
            style={{ opacity: 0 }}
            className="md:col-span-2 flex flex-col justify-between gap-10"
          >
            {/* Email */}
            <div>
              <p className="font-mono text-[10px] tracking-widest text-[var(--muted)] uppercase mb-3">
                Email
              </p>
              <a
                href={`mailto:${PERSONAL.email}`}
                className="font-display font-bold text-xl max-[375px]:text-lg hover:text-[var(--accent)] transition-colors duration-200 inline-flex items-center gap-2 group"
              >
                {PERSONAL.email}
                <ArrowUpRight
                  size={16}
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                />
              </a>
            </div>

            {/* Social icons */}
            <div>
              <p className="font-mono text-[10px] tracking-widest text-[var(--muted)] uppercase mb-5">
                Social
              </p>
              <div className="flex flex-col gap-4">
                {SOCIAL_LINKS.map((link, i) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target={
                        link.href.startsWith("mailto") ? undefined : "_blank"
                      }
                      rel="noopener noreferrer"
                      ref={(el) => {
                        socialButtonRefs.current[i] = el;
                      }}
                      className="inline-flex items-center gap-3 font-mono text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-200 group w-fit"
                      aria-label={link.label}
                    >
                      <span className="w-8 h-8 rounded-full border border-[var(--border)] flex items-center justify-center group-hover:border-[var(--foreground)] transition-colors duration-200">
                        <Icon size={13} />
                      </span>
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Location */}
            <div>
              <p className="font-mono text-[10px] tracking-widest text-[var(--muted)] uppercase mb-2">
                Based in
              </p>
              <p className="font-display font-semibold">{PERSONAL.location}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
