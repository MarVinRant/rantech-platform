import { CheckCircle2 } from "lucide-react";
import { Badge, Card, Heading } from "@/components/ui";
import type { NarrativeCard } from "@/content/home";
/** Honest operational pillar; it deliberately avoids testimonial or metric patterns. */
export function TrustPillar({ item }: { item: NarrativeCard }) {
  return (
    <Card
      data-motion-card
      variant="default"
      className="motion-card h-full border-t-2 border-t-brand/70 p-6 transition-colors duration-200 hover:border-brand/60"
    >
      <CheckCircle2 aria-hidden className="size-5 text-brand" />
      {item.badge && (
        <Badge variant="neutral" className="mt-5">
          {item.badge}
        </Badge>
      )}
      <Heading as="h3" size="h4" className="mt-4">
        {item.title}
      </Heading>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
    </Card>
  );
}
