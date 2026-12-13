"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type ComponentProps, useRef } from "react";
import { SECTION } from "@/config/site";
import { model, modelChanged } from "../motion";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);

/** Chapters after the first screen; the timeline runs 0 → CHAPTERS, one unit per chapter. */
const CHAPTERS = 6;

// The story's timeline, in chapters: at time i the stage shows chapter i's scene in full and
// its card is in focus. Time 0 → 1 plays while the first screen scrolls away (the file is uploaded);
// 1 → CHAPTERS while the stage is pinned and the chapters' cards pass over it. Parts are found by data-part; their resting state
// (hidden) is in the CSS modules.
function storyTimeline(root: HTMLElement) {
  const part = (name: string) => gsap.utils.toArray<HTMLElement>(`[data-part="${name}"]`, root);
  const one = (name: string) => part(name)[0] ?? null;
  const tl = gsap.timeline({
    paused: true,
    defaults: { duration: 0.2, ease: "power1.inOut" },
    onUpdate: modelChanged,
  });

  // 1 — the design project is uploaded
  tl.fromTo(part("file"), { autoAlpha: 0, y: -12 }, { autoAlpha: 1, y: 0 }, 0.3)
    .fromTo(part("file-progress"), { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "none" }, 0.45);

  // 2 — AI reads the sheet, the engine checks. The scan line passes first; the walls and
  // openings show behind it (a clip that follows the line); the points, tags and checks come
  // only once it has passed the whole sheet. All of it is over by 2, the chapter's own stop.
  const walls = one("read-walls")?.querySelectorAll("path") ?? [];
  const scanEnd = 1.56;
  tl.to(part("file"), { autoAlpha: 0, duration: 0.08 }, 1.08)
    .to(part("reading"), { opacity: 1, duration: 0.04 }, 1.12)
    .fromTo(part("scan"), { y: 0, opacity: 1 }, { y: 504, duration: scanEnd - 1.12, ease: "none" }, 1.12)
    .fromTo(
      part("scan-passed"),
      { attr: { height: 0 } },
      { attr: { height: 504 }, duration: scanEnd - 1.12, ease: "none" },
      1.12,
    )
    .to(part("scan"), { opacity: 0, duration: 0.04 }, scanEnd)
    .to(part("furniture"), { opacity: 0.2, duration: 0.35 }, 1.18)
    .to(part("floors"), { opacity: 0.4, duration: 0.35 }, 1.18)
    .set(walls, { strokeDashoffset: 0 }, 1.12)
    .set(part("read-openings"), { opacity: 1 }, 1.12)
    .fromTo(
      part("read-point"),
      // Grown from their centre: an SVG element scales from its corner by default, and the
      // squares would fly in to their points
      { opacity: 0, scale: 0.3, transformOrigin: "50% 50%" },
      { opacity: 1, scale: 1, duration: 0.1, stagger: 0.008 },
      scanEnd + 0.02,
    )
    .to(part("read-tag"), { opacity: 1, duration: 0.08, stagger: 0.04 }, scanEnd + 0.14)
    .fromTo(
      part("read-check"),
      { opacity: 0, scale: 0 },
      { opacity: 1, scale: 1, duration: 0.06, stagger: 0.04 },
      scanEnd + 0.24,
    )
    .fromTo(part("read-stamp"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.08 }, scanEnd + 0.28);

  // 3 — questions the project leaves open, and the answers
  tl.to([...part("read-tag"), ...part("read-stamp")], { opacity: 0, duration: 0.1 }, 2.15)
    .fromTo(part("question"), { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, duration: 0.15, stagger: 0.22 }, 2.25)
    .fromTo(part("answer"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1, stagger: 0.22 }, 2.42);

  const dimLines = one("dims")?.querySelectorAll("path") ?? [];

  // 4 — the walls rise into the 3D model, the camera turns, the wiring is laid
  tl.to(part("question"), { autoAlpha: 0, duration: 0.1, stagger: 0.03 }, 3.1)
    .to(part("model"), { opacity: 1, duration: 0.15 }, 3.2)
    .to([...part("reading"), ...part("design"), ...part("dims")], { opacity: 0, duration: 0.15 }, 3.25)
    .to(model, { rise: 1, duration: 0.4 }, 3.35)
    .to(model, { tilt: 1, duration: 0.5 }, 3.35)
    .to(model, { wires: 1, duration: 0.3, ease: "none" }, 3.7)
    .to(part("callout"), { opacity: 1, duration: 0.1, stagger: 0.08 }, 3.78);

  // 5 — the model folds back into the plan and becomes the electrical drawing
  tl.to(part("callout"), { opacity: 0, duration: 0.08 }, 4.12)
    .to(model, { tilt: 0, duration: 0.4 }, 4.2)
    .to(model, { rise: 0, duration: 0.3 }, 4.4)
    .to(part("drawing"), { opacity: 1, duration: 0.15 }, 4.62)
    // The dimensions are drawn in again over the drawing
    .set(dimLines, { strokeDashoffset: 1 }, 4.6)
    .set(part("dims"), { opacity: 1 }, 4.62)
    .to(dimLines, { strokeDashoffset: 0, duration: 0.3, stagger: 0.006 }, 4.64)
    .to(part("model"), { opacity: 0, duration: 0.15 }, 4.7);

  // 6 — the estimate comes out of the drawing: its sheets one by one, the back one first, then
  // the rows of the sheet in front
  const sheets = [...part("estimate-sheet")].reverse();
  const rows = one("estimate")?.querySelectorAll('[data-depth="0"] tbody tr') ?? [];
  tl.to([...part("drawing"), ...part("dims")], { opacity: 0.3, duration: 0.2 }, 5.15)
    .set(part("estimate"), { autoAlpha: 1 }, 5.2)
    .fromTo(sheets, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.2, stagger: 0.08 }, 5.2)
    .fromTo(rows, { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.08, stagger: 0.04 }, 5.5);

  // The timeline is exactly CHAPTERS long, so time = chapters scrolled
  tl.set({}, {}, CHAPTERS);
  return tl;
}

/** Seconds one slide takes: slow on purpose, so the scene it plays can be followed. */
const SLIDE = 1.6;
/** Pixels of wheel or swipe that make a gesture: less is a jitter and moves nothing. */
const GESTURE = 40;
/** Milliseconds without wheel events after which the next one starts a new gesture; until
 *  then the events are the same gesture, or a trackpad's inertia after it. */
const QUIET = 220;
/** Pixels within which the scroll counts as standing at a stop. */
const NEAR = 2;

const KEYS: Record<string, 1 | -1> = { ArrowDown: 1, PageDown: 1, " ": 1, ArrowUp: -1, PageUp: -1 };

/** Wheel delta in pixels, whatever unit the browser reports it in. */
const wheelPixels = (event: WheelEvent) =>
  event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);

/** The story as a slider. Between the first screen and the last chapter one gesture — a turn
 *  of the wheel, a swipe, an arrow or page key — moves exactly one stop, as a slow scroll the
 *  scene follows; whatever comes during the move, or as the same gesture's inertia, is
 *  swallowed. Past the last chapter the scroll is free again, and scrolling back up into the
 *  story lands on the last chapter. A scroll that ends between stops anyway (the scrollbar,
 *  a fling on a phone) settles on the nearest one. With reduced motion the scroll stays free
 *  and only go() is used, without animation.
 *
 *  Stops are scroll positions; a stop's index is its time on the story's timeline. A move
 *  calls onMove(index) as it starts and onMove(null) when it ends or is interrupted: during
 *  the move the scene is driven by the move, not by the scroll. */
function storySlider(stops: () => number[], reduce: boolean, onMove: (index: number | null) => void) {
  let moving = false;
  // The move sets the scroll every frame: CSS smooth scrolling (global.css) would turn each
  // step into a smooth scroll of its own, and the page would lag behind the move. ScrollTrigger
  // puts smooth back inline after every refresh, so it is switched off for each move
  const html = document.documentElement;
  const stop = () => {
    moving = false;
    html.style.removeProperty("scroll-behavior");
    onMove(null);
  };
  const go = (index: number) => {
    const y = stops()[index];
    if (y === undefined) return;
    moving = !reduce;
    html.style.scrollBehavior = "auto";
    if (!reduce) onMove(index);
    gsap.to(window, {
      // A scroll the slider does not catch (the scrollbar) takes over from the move
      scrollTo: { y, autoKill: true },
      duration: reduce ? 0 : SLIDE,
      ease: "power2.inOut",
      overwrite: true,
      onComplete: stop,
      onInterrupt: stop,
    });
  };
  const kill = () => {
    gsap.killTweensOf(window);
    html.style.removeProperty("scroll-behavior");
  };
  if (reduce) return { go, destroy: kill };

  const lastIndex = () => stops().length - 1;
  const last = () => stops().at(-1) ?? 0;
  /** The index of the stop one step from here in the direction, or null outside the slider. */
  const next = (dir: 1 | -1): number | null => {
    const y = window.scrollY;
    const list = stops();
    if (list.length === 0) return null;
    if (dir > 0) {
      if (y >= last() - NEAR) return null;
      const index = list.findIndex((at) => at > y + NEAR);
      return index < 0 ? null : index;
    }
    if (y > last() + NEAR) return null;
    for (let i = list.length - 1; i >= 0; i--) {
      const at = list[i];
      if (at !== undefined && at < y - NEAR) return i;
    }
    return null;
  };

  // A panel over the page (ui/Panel, a popover) is open: the page stays put (its CSS locks the
  // scroll) and every gesture belongs to the panel. Without this the slider would swallow the
  // panel's own scroll and move the page under it: a script scroll ignores overflow: hidden
  const covered = () => {
    try {
      return document.querySelector(":popover-open") !== null;
    } catch {
      // A browser without popovers has no panels open
      return false;
    }
  };

  // The wheel: a gesture is a run of events without a QUIET gap; it moves one stop once it
  // has gone GESTURE pixels, and the rest of the run is spent
  let lastWheel = 0;
  let sum = 0;
  let spent = false;
  const onWheel = (event: WheelEvent) => {
    if (event.ctrlKey || Math.abs(event.deltaY) < Math.abs(event.deltaX) || covered()) return;
    const now = performance.now();
    if (now - lastWheel > QUIET) {
      sum = 0;
      spent = false;
    }
    lastWheel = now;
    const delta = wheelPixels(event);
    const dir = delta > 0 ? 1 : -1;
    let to = next(dir);
    // Back up from below: a scroll that would cross the last chapter stops on it
    const y = window.scrollY;
    if (to === null && dir < 0 && y > last() + NEAR && y + delta < last()) to = lastIndex();
    if (to === null && !moving && !spent) return;
    event.preventDefault();
    if (moving || spent || to === null) return;
    sum += delta;
    if (Math.abs(sum) < GESTURE) return;
    spent = true;
    go(to);
  };

  // A swipe: one stop per touch, as soon as the finger has gone GESTURE pixels
  let touchY: number | null = null;
  let swiped = false;
  const onTouchStart = (event: TouchEvent) => {
    touchY = event.touches.length === 1 ? (event.touches[0]?.clientY ?? null) : null;
    touching = true;
    swiped = false;
  };
  const onTouchMove = (event: TouchEvent) => {
    const y = event.touches[0]?.clientY;
    if (touchY === null || y === undefined || event.touches.length > 1 || covered()) return;
    const dy = touchY - y;
    const dir = dy > 0 ? 1 : -1;
    let to = next(dir);
    // Back up from below: a swipe up within a screen under the last chapter lands on it. Left
    // to the browser, the fling's inertia carries the page past the last chapter, and it
    // settles on a stop only once the inertia has died down, seconds later
    const at = window.scrollY;
    if (to === null && dir < 0 && at > last() + NEAR && at - last() < window.innerHeight) to = lastIndex();
    if (to === null && !moving && !swiped) return;
    if (event.cancelable) event.preventDefault();
    if (moving || swiped || to === null || Math.abs(dy) < GESTURE) return;
    swiped = true;
    go(to);
  };

  // Arrows, Page Up/Down and Space; not while typing, nor Space on a button
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || covered()) return;
    let dir = KEYS[event.key];
    if (!dir) return;
    if (event.key === " " && event.shiftKey) dir = -1;
    const target = event.target as Element | null;
    if (target?.closest("input, textarea, select, [contenteditable]")) return;
    if (event.key === " " && target?.closest("button, [role='button']")) return;
    const to = next(dir);
    if (to === null && !moving) return;
    event.preventDefault();
    if (!moving && to !== null) go(to);
  };

  // A fling's inertia, after the finger has left: crossing the last chapter upwards, the page
  // lands on it at once instead of drifting on into the story and settling seconds later
  let touching = false;
  let lastY = window.scrollY;
  const onTouchEnd = (event: TouchEvent) => {
    touching = event.touches.length > 0;
  };
  const onScroll = () => {
    const y = window.scrollY;
    const crossed = lastY > last() + NEAR && y <= last() + NEAR;
    lastY = y;
    if (crossed && !moving && !touching && !covered() && touchY !== null) go(lastIndex());
  };

  // A scroll that ended between stops settles on the nearest one
  const settle = () => {
    if (moving || covered()) return;
    const y = window.scrollY;
    if (y > last() + NEAR) return;
    const list = stops();
    let nearest = -1;
    list.forEach((at, i) => {
      const best = list[nearest];
      if (best === undefined || Math.abs(at - y) < Math.abs(best - y)) nearest = i;
    });
    const at = list[nearest];
    if (at !== undefined && Math.abs(at - y) > NEAR) go(nearest);
  };

  const active = { passive: false } as const;
  window.addEventListener("wheel", onWheel, active);
  window.addEventListener("touchstart", onTouchStart, { passive: true });
  window.addEventListener("touchmove", onTouchMove, active);
  window.addEventListener("touchend", onTouchEnd, { passive: true });
  window.addEventListener("touchcancel", onTouchEnd, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("keydown", onKeyDown);
  ScrollTrigger.addEventListener("scrollEnd", settle);
  return {
    go,
    destroy: () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      ScrollTrigger.removeEventListener("scrollEnd", settle);
      kill();
    },
  };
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
      const lead = element.querySelector<HTMLElement>('[data-edge="lead"]');
      const tail = element.querySelector<HTMLElement>('[data-edge="tail"]');
      const footer = document.querySelector<HTMLElement>("footer");
      const css = (name: string) => parseFloat(getComputedStyle(element).getPropertyValue(name)) || 0;
      // The track starts under the navigator: the stage is pinned when the track's top reaches
      // the navigator's bottom
      const pinned = () => `top ${css("--header-h") + css("--steps-h")}px`;
      const captions = gsap.utils.toArray<HTMLElement>('[data-part="caption"]', element);
      const caption = captions[0];
      const stopLength = () => caption?.offsetHeight || 0.9 * window.innerHeight;

      // Every card as tall as the tallest: each text gets the room left under its own head
      // (--text-min; the phone layout uses it), so the heads stand at one place on every slide
      const evenCards = () => {
        const cards = captions.map((slot) => {
          // The slot holds the card; the card holds the head and the text
          const [head, text] = Array.from(slot.firstElementChild?.children ?? []) as HTMLElement[];
          text?.style.removeProperty("--text-min");
          return { text, head: head?.offsetHeight ?? 0 };
        });
        const tallest = Math.max(...cards.map(({ text, head }) => head + (text?.offsetHeight ?? 0)));
        cards.forEach(({ text, head }) => text?.style.setProperty("--text-min", `${tallest - head}px`));
      };
      evenCards();
      void document.fonts?.ready.then(evenCards);
      window.addEventListener("resize", evenCards);

      gsap.matchMedia().add(
        // matchMedia runs the setup only while some condition matches: "all" always does
        { all: "all", reduce: "(prefers-reduced-motion: reduce)" },
        (context) => {
          const { reduce } = context.conditions ?? {};
          const tl = storyTimeline(element);

          let intro: ScrollTrigger | null = null;
          let story: ScrollTrigger | null = null;
          let after: ScrollTrigger | null = null;
          let end: ScrollTrigger | null = null;
          // While the slider moves, the move drives the scene, not the scroll
          let sliding = false;
          const sync = () => {
            const time = (intro?.progress ?? 0) + (story?.progress ?? 0) * (CHAPTERS - 1);
            const active = time < 0.5 ? 0 : Math.round(time);
            // The navigator is the page's progress, left to right: the lead-in fills while the
            // first screen scrolls away (time 0 → 1), step n while the story goes from chapter n
            // to n + 1, the last step from the last chapter to the footer, the tail over the footer
            const fill = (bar: HTMLElement | null, value: number) =>
              bar?.style.setProperty("--fill", String(gsap.utils.clamp(0, 1, value)));
            fill(lead, intro?.progress ?? 0);
            steps.forEach((step, i) => {
              if (i + 1 === active) step.setAttribute("aria-current", "step");
              else step.removeAttribute("aria-current");
              fill(step, i + 1 < CHAPTERS ? time - 1 - i : (after?.progress ?? 0));
            });
            fill(tail, end?.progress ?? 0);
            if (reduce) tl.time(active);
            else if (!sliding)
              gsap.to(tl, {
                time,
                duration: 0.15,
                ease: "power2.out",
                overwrite: true,
              });
          };
          // The first screen scrolls away: chapter 0 → 1
          intro = ScrollTrigger.create({
            trigger: track,
            start: 0,
            end: pinned,
            onUpdate: sync,
            onRefresh: sync,
          });
          // The stage is pinned (CSS sticky) and the cards pass over it: one stop per chapter,
          // a caption slot's height (--stop in the CSS, 90svh). Measured, not 0.9 × innerHeight:
          // on a phone innerHeight grows as the address bar hides, while svh does not, and the
          // cards would drift away from their scenes
          story = ScrollTrigger.create({
            trigger: track,
            start: pinned,
            end: () => `+=${(CHAPTERS - 1) * stopLength()}`,
            onUpdate: sync,
            onRefresh: sync,
          });
          if (footer) {
            // Past the story: from the last chapter until the footer shows on the screen's bottom
            after = ScrollTrigger.create({
              trigger: track,
              start: () => story?.end ?? 0,
              endTrigger: footer,
              end: "top bottom",
              onUpdate: sync,
              onRefresh: sync,
            });
            // The footer: from its top on the screen's bottom to the end of the page
            end = ScrollTrigger.create({
              trigger: footer,
              start: "top bottom",
              end: "max",
              onUpdate: sync,
              onRefresh: sync,
            });
          }
          sync();

          // A chapter is where its card is in focus; the slider's stops are the first screen
          // and the chapters
          const chapterStop = (step: number) =>
            story ? story.start + ((step - 1) / (CHAPTERS - 1)) * (story.end - story.start) : 0;
          const stops = () =>
            story ? [0, ...Array.from({ length: CHAPTERS }, (_, i) => chapterStop(i + 1))] : [];

          // A move plays the scene from where it is to the stop's chapter in the move's own time,
          // evenly: it starts and ends with the scroll. By the scroll alone the scene would lag:
          // the scroll eases in and out, and a chapter's scene plays mostly in the end of its
          // stretch, where the scroll is slowing down
          const slider = storySlider(stops, reduce === true, (index) => {
            sliding = index !== null;
            if (index === null) sync();
            else gsap.to(tl, { time: index, duration: SLIDE, ease: "none", overwrite: true });
          });

          // The navigator, and every link to the story, go to a chapter's stop
          const onClick = (event: MouseEvent) => {
            const link = (event.target as Element | null)?.closest<HTMLAnchorElement>(`a[href="#${SECTION.how}"]`);
            if (!link || !story) return;
            event.preventDefault();
            slider.go(Number(link.dataset.step) || 1);
          };
          document.addEventListener("click", onClick);
          return () => {
            document.removeEventListener("click", onClick);
            slider.destroy();
          };
        },
      );
      // The scroll cue goes once the page leaves its very top (CSS: data-scrolled)
      const onScroll = () => element.toggleAttribute("data-scrolled", window.scrollY > 0);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        window.removeEventListener("resize", evenCards);
        window.removeEventListener("scroll", onScroll);
        element.removeAttribute("data-motion");
        element.removeAttribute("data-scrolled");
      };
    },
    { scope: root },
  );

  // data-motion is already on in the server's HTML by Story's inline script: not a mismatch
  return <section ref={root} {...props} suppressHydrationWarning />;
}
