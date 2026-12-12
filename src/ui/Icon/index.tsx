// Line icons on a 24px grid, drawn with currentColor: they take the colour of the text around.

const PATHS = {
  plan: "M3 3h18v18H3zM3 12h7M14 3v7M14 14v7M10 12v3",
  socket: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9 10v3M15 10v3M12 16v1",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1.1 1.3 1.1 2.2h5c0-.9.5-1.7 1.1-2.2A6 6 0 0 0 12 3z",
  route: "M5 19V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v10M3 19h4M17 19h4M10 5V3M14 5V3",
  drop: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11zM9.5 14.5a2.5 2.5 0 0 0 2.5 2.5",
  wall: "M3 4h18v16H3zM3 9h18M3 15h18M8 4v5M15 9v6M10 15v5",
  sheet: "M4 3h16v18H4zM4 8h16M4 13h16M4 18h16M10 3v18",
  file: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h6",
  check: "M5 12.5l4.5 4.5L19 7.5",
  close: "M6 6l12 12M18 6L6 18",
  arrow: "M5 12h14M13 6l6 6-6 6",
  // Chevrons: "opens a sheet from below" (header items) and "opens a list" (the language menu)
  up: "M7 14.5l5-5 5 5",
  down: "M7 9.5l5 5 5-5",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  // Colour scheme: the sun, the moon, and "as the system" — a circle half hatched
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  moon: "M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z",
  auto: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 3v18M12 8h4.5M12 12h6M12 16h4.5",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 24, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
