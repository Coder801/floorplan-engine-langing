"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FileStackIcon, GiftIcon, RouteIcon, SparklesIcon, TimerIcon } from "lucide-react";
import { useRef, useSyncExternalStore } from "react";
import { APP_URL, SECTION } from "@/config/site";
import { Aurora, Grid } from "@/ui/Aurora";
import { Badge } from "@/ui/Badge";
import { Button } from "@/ui/Button";
import type { SectionProps } from "../types";
import { HeroPanel } from "./HeroPanel";

// The first screen, after the hero of the Orion test site: a full-height frame over the aurora and
// the grid; the copy on the left (badge, gradient title, subtitle, lead, two buttons, three
// facts), a glass window with what the set contains on the right. Leaving the screen, the copy
// lifts and fades while the window straightens from a slight 3D tilt — desktop only, never
// with reduced motion.

const EASE = [0.21, 0.47, 0.32, 0.98] as const;
// One icon per fact, in dictionary order: one entry point, free, within a working day.
const FACT_ICONS = [FileStackIcon, GiftIcon, TimerIcon] as const;

const DESKTOP = "(min-width: 1024px)";
function subscribe(onChange: () => void) {
  const query = window.matchMedia(DESKTOP);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const useDesktop = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(DESKTOP).matches,
    () => false,
  );

export function Hero({ content }: SectionProps) {
  const { hero } = content;
  const scope = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const scrubbed = useDesktop() && !reduced;

  const { scrollYProgress } = useScroll({ target: scope, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const copyScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const copyOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [-12, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [6, 0]);
  const visualY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  const enter = (delay: number, y = 24) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE },
  });

  return (
    <section ref={scope} aria-labelledby="hero-title" className="relative overflow-x-clip">
      <Aurora strong className="mask-[linear-gradient(to_bottom,black_75%,transparent)]" />
      <Grid />
      <div className="relative flex min-h-svh flex-col justify-center pt-32 pb-16 lg:pt-36 lg:pb-12">
        <div className="container-wide grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <motion.div
            style={scrubbed ? { y: copyY, scale: copyScale, opacity: copyOpacity } : undefined}
            className="flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <motion.div data-reveal {...enter(0, 16)}>
              <Badge className="mb-6 tracking-widest uppercase">
                <SparklesIcon aria-hidden className="text-accent" />
                {hero.eyebrow}
              </Badge>
            </motion.div>

            <motion.h1
              id="hero-title"
              data-reveal
              {...enter(0.1)}
              className="font-heading text-4xl font-bold sm:text-5xl xl:text-6xl"
            >
              <span className="text-gradient">{hero.title}</span>{" "}
              <span className="mt-3 block text-3xl sm:text-4xl xl:text-5xl">{hero.subtitle}</span>
            </motion.h1>

            <motion.p
              data-reveal
              {...enter(0.2)}
              className="mt-6 max-w-xl text-lg leading-relaxed text-balance text-muted-foreground sm:text-xl"
            >
              {hero.lead}
            </motion.p>

            <motion.div data-reveal {...enter(0.3)} className="mt-9 flex flex-col items-center gap-3.5 sm:flex-row">
              <Button href={APP_URL} size="xl" arrow>
                {hero.primary}
              </Button>
              <Button href={`#${SECTION.how}`} size="xl" variant="glass">
                <RouteIcon aria-hidden />
                {hero.secondary}
              </Button>
            </motion.div>

            <motion.ul
              data-reveal
              {...enter(0.4)}
              className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-6 lg:justify-start"
            >
              {hero.facts.map((fact, i) => {
                const Icon = FACT_ICONS[i % FACT_ICONS.length]!;
                return (
                  <li key={fact} className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground">
                    <Icon aria-hidden className="size-4 shrink-0 text-accent" />
                    {fact}
                  </li>
                );
              })}
            </motion.ul>
          </motion.div>

          {/* Hidden on phones so the first screen fits one viewport, as on Orion */}
          <motion.div
            style={scrubbed ? { rotateY, rotateX, y: visualY, transformPerspective: 1400 } : undefined}
            className="hidden md:block"
          >
            <HeroPanel panel={hero.panel} reduced={reduced ?? false} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
