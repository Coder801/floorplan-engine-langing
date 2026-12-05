import { BRAND, SECTION } from "@/config/site";
import { Logo } from "@/ui/Logo";
import type { SectionProps } from "../types";

// The year is the build year: pages are static, a rebuild once a year is enough.
const YEAR = new Date().getFullYear();

// The template's footer, cut to what the landing has: brand and tagline, the section links, the
// faded wordmark and the rights line.
export function Footer({ content }: SectionProps) {
  const { nav, footer } = content;
  const links = [
    [SECTION.how, nav.how],
    [SECTION.deliverables, nav.deliverables],
    [SECTION.audiences, nav.audiences],
    [SECTION.pricing, nav.pricing],
    [SECTION.faq, nav.faq],
  ] as const;

  return (
    <footer className="relative border-t">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent"
      />
      <div className="container-wide py-16 lg:py-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex max-w-sm flex-col gap-4">
            <Logo />
            <p className="text-sm leading-relaxed text-muted-foreground">{footer.tagline}</p>
          </div>
          <nav aria-label={nav.sections}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {links.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div aria-hidden className="mt-16 overflow-hidden text-foreground select-none">
          <svg viewBox="0 0 1000 145" className="-mb-4 block h-auto w-full sm:-mb-10" role="presentation">
            <defs>
              <linearGradient id="footer-wordmark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="currentColor" stopOpacity="0.22" />
                <stop offset="0.5" stopColor="currentColor" stopOpacity="0.06" />
                <stop offset="1" stopColor="currentColor" stopOpacity="0" />
              </linearGradient>
            </defs>
            <text
              x="0"
              y="140"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              className="font-brand"
              fontSize="190"
              fontWeight="600"
              fill="url(#footer-wordmark)"
            >
              {BRAND.toUpperCase()}
            </text>
          </svg>
        </div>

        <p className="border-t pt-8 text-xs text-muted-foreground">
          © {YEAR} {BRAND}. {footer.rights}
        </p>
      </div>
    </footer>
  );
}
