import { APP_URL } from "@/config/site";
import { Aurora, Grid } from "@/ui/Aurora";
import { Button } from "@/ui/Button";
import { Reveal } from "@/ui/Reveal";
import type { SectionProps } from "../types";

// The last call: a rounded frame over the aurora and the grid.
export function Cta({ content }: SectionProps) {
  const { cta } = content;
  return (
    <section aria-labelledby="cta-title" className="relative py-20 lg:py-28">
      <div className="container-wide">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border px-6 py-20 text-center lg:py-28">
            <Aurora strong />
            <Grid className="mask-[radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]" />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent"
            />
            <div className="relative mx-auto max-w-3xl">
              <h2 id="cta-title" className="font-heading text-3xl font-semibold sm:text-5xl">
                {cta.title}
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">{cta.text}</p>
              <div className="mt-9 flex justify-center">
                <Button href={APP_URL} size="xl" arrow>
                  {cta.button}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
