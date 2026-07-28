import { Card, Heading } from "@/components/ui";
import type { NarrativeCard } from "@/content/home";
/** One semantic method stage; the ordered list preserves sequence without relying on color alone. */
export function MethodStep({ item, index }: { item: NarrativeCard; index: number }) {
  return (
    <li className="relative">
      <Card
        variant="default"
        data-motion-card
        className="motion-card relative h-full p-6"
      >
        <span
          aria-hidden
          className="mb-6 grid size-10 place-items-center rounded-full border border-brand/50 bg-background font-mono text-sm font-semibold text-brand"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        {item.badge && (
          <p className="text-xs font-semibold uppercase tracking-[.1em] text-brand">
            {item.badge}
          </p>
        )}
        <Heading as="h3" size="h4" className="mt-3">
          {item.title}
        </Heading>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          {item.description}
        </p>
        {item.benefit && (
          <p className="mt-5 border-t border-border pt-4 text-sm font-medium text-foreground">
            {item.benefit}
          </p>
        )}
      </Card>
    </li>
  );
}
