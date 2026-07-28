import { Bot, CloudCog, DatabaseZap, Layers3, Workflow } from "lucide-react";
import { Badge, Card, Heading } from "@/components/ui";
import type { NarrativeCard } from "@/content/home";

const icons = {
  experience: Layers3,
  automation: Workflow,
  ai: Bot,
  data: DatabaseZap,
  infrastructure: CloudCog
};
/** Capability group explains purpose and use case instead of listing vendor logos. */
export function TechnologyGroup({ item }: { item: NarrativeCard }) {
  const Icon =
    item.visualKind && item.visualKind in icons
      ? icons[item.visualKind as keyof typeof icons]
      : Layers3;
  return (
    <Card
      data-motion-card
      variant="default"
      className="motion-card h-full p-6 transition-[border-color,box-shadow] duration-200 hover:border-brand/40 hover:shadow-soft"
    >
      <div className="flex items-start gap-4">
        <span
          aria-hidden
          className="grid size-10 shrink-0 place-items-center rounded-[var(--radius-control)] border border-brand/30 bg-brand/10 text-brand"
        >
          <Icon className="size-5" />
        </span>
        <div>
          {item.badge && <Badge variant="neutral">{item.badge}</Badge>}
          <Heading as="h3" size="h4" className="mt-3">
            {item.title}
          </Heading>
        </div>
      </div>
      <p className="mt-5 text-sm leading-6 text-muted-foreground">{item.description}</p>
      {item.when && (
        <p className="mt-5 border-t border-border pt-4 text-sm leading-6 text-foreground">
          <span className="font-semibold">Quando usar: </span>
          {item.when}
        </p>
      )}
      {item.benefit && (
        <p className="mt-4 text-sm font-medium leading-6 text-brand">{item.benefit}</p>
      )}
    </Card>
  );
}
