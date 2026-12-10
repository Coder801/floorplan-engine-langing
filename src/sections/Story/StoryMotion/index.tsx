"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type ComponentProps, useRef } from "react";
import { model, modelChanged } from "../motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Chapters after the first screen; the timeline runs 0 → CHAPTERS, one unit per chapter. */
const CHAPTERS = 6;

// The story's timeline, in chapters: at time i the stage shows chapter i's scene in full and
// its card is in focus. Time 0 → 1 plays while the first screen scrolls away (the file is uploaded);
// 1 → CHAPTERS while the stage is pinned and the chapters' cards pass over it. Parts are found by data-part; their resting state
// (hidden) is in the CSS modules.
function storyTimeline(root: HTMLElement) {
  const part = (name: string) => gsap.utils.toArray<HTMLElement>(`[data-part="${name}"]`, root);
  const one = (name: string) => part(name)[0] ?? null;
  const tl = gsap.timeline({ paused: true, defaults: { duration: 0.2, ease: "power1.inOut" }, onUpdate: modelChanged });

  // 1 — the design project is uploaded
  tl.fromTo(part("file"), { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0 }, 0.3)
    .fromTo(part("file-progress"), { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "none" }, 0.45);

  // 2 — AI reads the sheet, the engineer checks
  const walls = one("read-walls")?.querySelectorAll("path") ?? [];
  tl.to(part("file"), { autoAlpha: 0, duration: 0.1 }, 1.15)
    .to(part("reading"), { opacity: 1, duration: 0.05 }, 1.2)
    .fromTo(part("scan"), { y: 0, opacity: 1 }, { y: 504, duration: 0.6, ease: "none" }, 1.22)
    .to(part("scan"), { opacity: 0, duration: 0.05 }, 1.8)
    .to(part("furniture"), { opacity: 0.2, duration: 0.4 }, 1.3)
    .to(part("floors"), { opacity: 0.4, duration: 0.4 }, 1.3)
    .to(walls, { strokeDashoffset: 0, duration: 0.3, stagger: 0.02 }, 1.3)
    .to(part("read-openings"), { opacity: 1, duration: 0.1 }, 1.6)
    .fromTo(part("read-point"), { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1, duration: 0.12, stagger: 0.012 }, 1.6)
    .to(part("read-tag"), { opacity: 1, duration: 0.1, stagger: 0.05 }, 1.7)
    .fromTo(part("read-check"), { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.08, stagger: 0.05 }, 1.86)
    .fromTo(part("read-stamp"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.1 }, 1.88);

  // 3 — questions the project leaves open, and the answers
  tl.to([...part("read-tag"), ...part("read-stamp")], { opacity: 0, duration: 0.1 }, 2.15)
    .fromTo(part("question"), { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, duration: 0.15, stagger: 0.22 }, 2.25)
    .fromTo(part("answer"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1, stagger: 0.22 }, 2.42);

  // 4 — the walls rise into the 3D model, the camera turns, the wiring is laid
  tl.to(part("question"), { autoAlpha: 0, duration: 0.1, stagger: 0.03 }, 3.1)
    .to(part("model"), { opacity: 1, duration: 0.15 }, 3.2)
    .to([...part("reading"), ...part("design")], { opacity: 0, duration: 0.15 }, 3.25)
    .to(model, { rise: 1, duration: 0.4 }, 3.35)
    .to(model, { tilt: 1, duration: 0.5 }, 3.35)
    .to(model, { wires: 1, duration: 0.3, ease: "none" }, 3.7)
    .to(part("callout"), { opacity: 1, duration: 0.1, stagger: 0.08 }, 3.78);

  // 5 — the model folds back into the plan and becomes the electrical drawing
  tl.to(part("callout"), { opacity: 0, duration: 0.08 }, 4.12)
    .to(model, { tilt: 0, duration: 0.4 }, 4.2)
    .to(model, { rise: 0, duration: 0.3 }, 4.4)
    .to(part("drawing"), { opacity: 1, duration: 0.15 }, 4.62)
    .to(part("model"), { opacity: 0, duration: 0.15 }, 4.7);

  // 6 — the estimate comes out of the drawing
  const rows = one("estimate")?.querySelectorAll("tbody tr") ?? [];
  tl.to(part("drawing"), { opacity: 0.3, duration: 0.2 }, 5.15)
    .fromTo(part("estimate"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.25 }, 5.2)
    .fromTo(rows, { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.1, stagger: 0.06 }, 5.4);

  // The timeline is exactly CHAPTERS long, so time = chapters scrolled
  tl.set({}, {}, CHAPTERS);
  return tl;
}

/** The story section; switches on the pinned layout (data-motion) and drives the stage from
 *  the scroll. The only client part of the story besides the 3D model: everything inside is
 *  server HTML passed in as children. */
export function StoryMotion(props: ComponentProps<"section">) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const element = root.current;
      const track = element?.querySelector<HTMLElement>("[data-track]");
      if (!element || !track) return;
      element.setAttribute("data-motion", "");
      const steps = gsap.utils.toArray<HTMLAnchorElement>("[data-step]", element);
      const header = () => parseFloat(getComputedStyle(element).getPropertyValue("--header-h")) || 0;
      const pinned = () => `top ${header()}px`;

      gsap.matchMedia().add(
        // matchMedia runs the setup only while some condition matches: "all" always does
        { all: "all", reduce: "(prefers-reduced-motion: reduce)" },
        (context) => {
          const { reduce } = context.conditions ?? {};
          const tl = storyTimeline(element);
          const snap = { directional: true, duration: { min: 0.25, max: 0.7 }, delay: 0.08, ease: "power2.inOut" };

          let intro: ScrollTrigger | null = null;
          let story: ScrollTrigger | null = null;
          const sync = () => {
            const time = (intro?.progress ?? 0) + (story?.progress ?? 0) * (CHAPTERS - 1);
            const active = time < 0.5 ? 0 : Math.round(time);
            steps.forEach((step, i) => {
              if (i + 1 === active) step.setAttribute("aria-current", "step");
              else step.removeAttribute("aria-current");
              // The navigator is the story's progress: step i fills while time goes i → i + 1
              step.style.setProperty("--fill", String(gsap.utils.clamp(0, 1, time - i)));
            });
            if (reduce) tl.time(active);
            else gsap.to(tl, { time, duration: 0.6, ease: "power2.out", overwrite: true });
          };
          // The first screen scrolls away: chapter 0 → 1, and the scroll settles at either end
          intro = ScrollTrigger.create({
            trigger: track,
            start: 0,
            end: pinned,
            snap: { snapTo: 1, ...snap },
            onUpdate: sync,
            onRefresh: sync,
          });
          // The stage is pinned (CSS sticky) and the cards pass over it: one stop per chapter
          // (--stop in the CSS, 90% of a screen), the scroll settles on them
          story = ScrollTrigger.create({
            trigger: track,
            start: pinned,
            end: () => `+=${(CHAPTERS - 1) * 0.9 * window.innerHeight}`,
            snap: { snapTo: 1 / (CHAPTERS - 1), ...snap },
            onUpdate: sync,
            onRefresh: sync,
          });
          sync();

          // The navigator: scroll to the chapter's stop
          const go = (event: Event) => {
            const step = Number((event.currentTarget as HTMLElement).dataset.step);
            if (!story || !step) return;
            event.preventDefault();
            const top = story.start + ((step - 1) / (CHAPTERS - 1)) * (story.end - story.start);
            window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
          };
          steps.forEach((step) => step.addEventListener("click", go));
          return () => steps.forEach((step) => step.removeEventListener("click", go));
        },
      );
      return () => element.removeAttribute("data-motion");
    },
    { scope: root },
  );

  return <section ref={root} {...props} />;
}
