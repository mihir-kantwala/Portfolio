// Centralized GSAP animation helpers.
// Call registerGSAPPlugins() once in a component before using scroll helpers.

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function registerGSAPPlugins() {
  gsap.registerPlugin(ScrollTrigger);
}

// Shared "play once when scrolled into view" trigger
const scrollTrigger = (trigger, start) => ({
  trigger,
  start,
  toggleActions: "play none none none",
});

// Staggered fade-up on page load
export function heroEntrance(targets, config = {}) {
  const {
    delay = 0,
    duration = 0.9,
    stagger = 0.12,
    y = 40,
    ease = "power3.out",
  } = config;

  return gsap.fromTo(
    targets.filter(Boolean), // refs that haven't mounted are null
    { opacity: 0, y },
    { opacity: 1, y: 0, duration, delay, stagger, ease, clearProps: "transform" },
  );
}

// Fade up when `trigger` scrolls into view
export function scrollFadeUp(trigger, targets, config = {}) {
  const {
    start = "top 82%",
    y = 35,
    duration = 0.8,
    stagger = 0.1,
    ease = "power2.out",
  } = config;

  return gsap.fromTo(
    targets,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      ease,
      clearProps: "transform",
      scrollTrigger: scrollTrigger(trigger, start),
    },
  );
}

// Cards scale + fade in with a stagger
export function staggerCards(trigger, cards) {
  return gsap.fromTo(
    Array.from(cards),
    { opacity: 0, y: 50, scale: 0.96 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.75,
      stagger: 0.12,
      ease: "power2.out",
      clearProps: "transform",
      scrollTrigger: scrollTrigger(trigger, "top 80%"),
    },
  );
}

// Timeline items slide in, alternating left / right
export function timelineReveal(items) {
  items.forEach((item, i) => {
    gsap.fromTo(
      item,
      { opacity: 0, x: i % 2 === 0 ? -40 : 40 },
      {
        opacity: 1,
        x: 0,
        duration: 0.7,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: scrollTrigger(item, "top 85%"),
      },
    );
  });
}

// Section title (+ optional subtitle) slides up
export function revealSectionHeading(titleEl, subtitleEl) {
  const targets = [titleEl, subtitleEl].filter(Boolean);
  if (!targets.length) return;

  return gsap.fromTo(
    targets,
    { opacity: 0, y: 25 },
    {
      opacity: 1,
      y: 0,
      duration: 0.75,
      stagger: 0.1,
      ease: "power2.out",
      clearProps: "transform",
      scrollTrigger: scrollTrigger(targets[0], "top 88%"),
    },
  );
}

// Element gently follows the cursor while hovered. Returns a cleanup function.
export function magneticHover(el, strength = 6) {
  const onMove = (e) => {
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    gsap.to(el, { x: dx * strength, y: dy * strength, duration: 0.4, ease: "power2.out" });
  };

  const onLeave = () => {
    gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1,0.4)" });
  };

  el.addEventListener("mousemove", onMove);
  el.addEventListener("mouseleave", onLeave);

  return () => {
    el.removeEventListener("mousemove", onMove);
    el.removeEventListener("mouseleave", onLeave);
  };
}
