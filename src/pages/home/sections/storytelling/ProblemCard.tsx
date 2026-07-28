import { ArrowUpRight } from "lucide-react";
import { Card, Heading } from "@/components/ui";
import type { NarrativeCard } from "@/content/home";
/** Situation, impact and opportunity in one neutral, non-alarmist card. */
export function ProblemCard({ item }: { item: NarrativeCard }) {
  return (
    <Card
      data-motion-card
      variant="default"
      className="motion-card h-full p-6 transition-[border-color,box-shadow] duration-200 hover:border-brand/40 hover:shadow-soft"
    >
      <Heading as="h3" size="h4">
        {item.title}
      </Heading>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
      {item.impact && (
        <div className="mt-5 border-l border-border pl-4">
          <p className="text-xs font-semibold uppercase tracking-[.1em] text-muted-foreground">
            Impacto
          </p>
          <p className="mt-2 text-sm leading-6 text-foreground">{item.impact}</p>
        </div>
      )}
      {item.opportunity && (
        <div className="mt-5 flex gap-3 rounded-[var(--radius-control)] bg-brand/10 p-3">
          <ArrowUpRight aria-hidden className="mt-0.5 size-4 shrink-0 text-brand" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.1em] text-brand">
              Oportunidade
            </p>
            <p className="mt-1 text-sm leading-6 text-foreground">{item.opportunity}</p>
          </div>
        </div>
      )}
    </Card>
  );
}
