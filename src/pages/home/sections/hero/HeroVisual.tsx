import { Bot, LayoutTemplate, Network, Workflow } from "lucide-react";
import { Badge, Card } from "@/components/ui";
import type { HeroContent } from "@/content/home";
import { cn } from "@/lib/cn";

type HeroVisualProps = { visual: HeroContent["visual"] };
const icons = {
  presence: LayoutTemplate,
  processes: Workflow,
  automation: Network,
  intelligence: Bot
};
/** Static, conceptual system map. It communicates capabilities without presenting false metrics. */
export function HeroVisual({ visual }: HeroVisualProps) {
  return (
    <div data-hero-visual className="relative mx-auto w-full max-w-xl lg:mx-0">
      <div
        aria-hidden
        className="absolute -inset-8 -z-10 rounded-full bg-brand/10 blur-3xl"
      />
      <div className="relative overflow-hidden rounded-[var(--radius-modal)] border border-border/80 bg-surface/90 p-4 shadow-raised backdrop-blur sm:p-6">
        <div
          aria-hidden
          className="absolute inset-0 opacity-50 [background-image:linear-gradient(hsl(var(--border))_1px,transparent_1px),linear-gradient(90deg,hsl(var(--border))_1px,transparent_1px)] [background-size:2rem_2rem]"
        />
        <div className="relative">
          <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
            <div>
              <Badge variant="premium">{visual.eyebrow}</Badge>
              <h2 className="mt-3 font-display text-xl font-semibold tracking-[-.02em] text-foreground">
                {visual.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {visual.description}
              </p>
            </div>
            <span
              aria-hidden
              className="mt-1 size-3 rounded-full bg-brand shadow-glow"
            />
          </div>
          <div className="relative mt-6 grid gap-3 sm:grid-cols-2">
            {visual.items.map((item, index) => {
              const Icon = icons[item.kind];
              return (
                <Card
                  key={item.label}
                  variant="glass"
                  padding="sm"
                  className={cn(
                    "relative min-h-32 bg-surface/85",
                    index === 0 && "sm:translate-y-3",
                    index === 3 && "sm:-translate-y-3"
                  )}
                >
                  <Icon aria-hidden className="size-5 text-brand" />
                  <p className="mt-5 text-sm font-semibold text-foreground">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    {item.description}
                  </p>
                </Card>
              );
            })}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-5 hidden border border-brand/20 sm:block"
            />
          </div>
          <div className="mt-6 flex items-center gap-3 rounded-[var(--radius-control)] border border-border bg-background/70 px-3 py-3">
            <span aria-hidden className="size-2 rounded-full bg-brand" />
            <p className="text-xs font-medium text-muted-foreground">
              Estratégia, presença e operação em uma única visão.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
