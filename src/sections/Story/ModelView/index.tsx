"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./ModelView.module.css";
import fallback from "./model-3d.png";
import type { Palette } from "./Scene";

// three.js is the heaviest thing on the page: its chunk is fetched only once the reader starts
// scrolling (or the page has been idle for a while), never for the first screen.
const Scene = dynamic(() => import("./Scene"), { ssr: false });

const IDLE_MS = 2500;

function readPalette(element: HTMLElement): Palette {
  const style = getComputedStyle(element);
  const token = (name: string) => style.getPropertyValue(name).trim();
  return {
    wall: token("--surface"),
    edge: token("--model-edge"),
    floor: token("--raise"),
    light: token("--wire-light"),
    socket: token("--wire-socket"),
    panel: token("--signal"),
  };
}

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** The 3D layer of the stage: the model when WebGL is there, a screenshot of the Shtroba viewer
 *  when it is not. */
export function ModelView({ alt }: { alt: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"waiting" | "webgl" | "fallback">("waiting");
  const [palette, setPalette] = useState<Palette | null>(null);
  const [stage, setStage] = useState<HTMLElement | null>(null);

  // Start loading on the first scroll or after a pause, whichever comes first
  useEffect(() => {
    const start = () => setState((now) => (now === "waiting" ? (hasWebGL() ? "webgl" : "fallback") : now));
    const timer = window.setTimeout(start, IDLE_MS);
    window.addEventListener("scroll", start, { once: true, passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", start);
    };
  }, []);

  // Re-read the colours when the scheme switches: by the system or by the header's button
  // (data-theme on <html>)
  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setPalette(readPalette(element));
    update();
    setStage(element.closest<HTMLElement>("[data-stage]"));
    scheme.addEventListener("change", update);
    const forced = new MutationObserver(update);
    forced.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      scheme.removeEventListener("change", update);
      forced.disconnect();
    };
  }, []);

  return (
    <div ref={frame} className={styles.frame}>
      {state === "webgl" && palette && (
        <Scene palette={palette} stage={stage} />
      )}
      {state === "fallback" && (
        <Image className={styles.fallback} src={fallback} alt={alt} sizes="(min-width: 960px) 640px, 100vw" />
      )}
    </div>
  );
}
