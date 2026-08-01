import { ArrowUpRight, Layers3 } from "lucide-react";
import { Badge, buttonVariants, Card, Heading } from "@/components/ui";
import type { PortfolioCase } from "@/content/home";
import { trackEvent } from "@/services/analytics/trackEvent";
import { PortfolioStatus } from "./PortfolioStatus";
export interface PortfolioCardProps {
  item: PortfolioCase;
  labels: {
    context: string;
    challenge: string;
    solution: string;
    technologies: string;
  };
}
/** Reusable editorial case frame for real future projects and transparent placeholders. */
export function PortfolioCard({ item, labels }: PortfolioCardProps) {
  return (
    <Card
      data-portfolio-card
      variant="case"
      padding="none"
      className="motion-card flex h-full flex-col"
    >
      <div className="relative min-h-44 overflow-hidden border-b border-border bg-surface-alt p-6">
        <div
          aria-hidden
          className="absolute inset-0 opacity-60 [background-image:linear-gradient(hsl(var(--border))_1px,transparent_1px),linear-gradient(90deg,hsl(var(--border))_1px,transparent_1px)] [background-size:2rem_2rem]"
        />
        <div className="relative flex items-start justify-between gap-4">
          <Badge variant="premium">{item.category}</Badge>
          <PortfolioStatus status={item.status} />
        </div>
        <div className="relative mt-10 flex items-end justify-between gap-4">
          <div>
            <Heading as="h3" size="h4">
              {item.name}
            </Heading>
            {item.isPlaceholder && (
              <p className="mt-2 text-sm text-muted-foreground">
                Estrutura pronta para um projeto real.
              </p>
            )}
          </div>
          <Layers3 aria-hidden className="size-6 text-brand" />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <dl className="grid gap-5">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[.1em] text-muted-foreground">
              {labels.context}
            </dt>
            <dd className="mt-2 text-sm leading-6 text-foreground">{item.context}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[.1em] text-muted-foreground">
              {labels.challenge}
            </dt>
            <dd className="mt-2 text-sm leading-6 text-foreground">{item.challenge}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[.1em] text-muted-foreground">
              {labels.solution}
            </dt>
            <dd className="mt-2 text-sm leading-6 text-foreground">{item.solution}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[.1em] text-muted-foreground">
              {labels.technologies}
            </dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {item.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-border bg-surface-alt px-2.5 py-1 text-xs text-muted-foreground"
                >
                  {technology}
                </span>
              ))}
            </dd>
          </div>
        </dl>
        <a
          className={`${buttonVariants({ variant: "ghost", size: "sm" })} mt-7 self-start`}
          href={item.cta.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("portfolio_case_click", { case_id: item.id })}
        >
          {item.cta.label}
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </div>
    </Card>
  );
}
