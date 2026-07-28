import { Check } from "lucide-react";
import { Card, Heading } from "@/components/ui";
import type { NarrativeCard } from "@/content/home";
export function DiagnosticInsightCard({ item }: { item: NarrativeCard }) {
  return (
    <Card data-motion-card variant="default" className="motion-card h-full p-6">
      <Check aria-hidden className="size-5 text-brand" />
      <Heading as="h3" size="h4" className="mt-5">
        {item.title}
      </Heading>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
      {item.benefit && (
        <p className="mt-5 border-t border-border pt-4 text-sm font-medium text-foreground">
          {item.benefit}
        </p>
      )}
    </Card>
  );
}
