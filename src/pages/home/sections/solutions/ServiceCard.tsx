import { Bot, LayoutPanelTop, MousePointerClick, Workflow } from "lucide-react";
import { Badge, Button, Card, Heading } from "@/components/ui";
import type { NarrativeCard } from "@/content/home";
import { appRoutes } from "@/config/routes";
import { useNavigate } from "@/lib/router";

const icons = {
  landing: MousePointerClick,
  site: LayoutPanelTop,
  automation: Workflow,
  ai: Bot
};
/** Solution card connects a concrete need to an appropriate service, without catalog language. */
export function ServiceCard({ item }: { item: NarrativeCard }) {
  const navigate = useNavigate();
  const Icon =
    item.visualKind && item.visualKind in icons
      ? icons[item.visualKind as keyof typeof icons]
      : LayoutPanelTop;
  return (
    <Card
      data-motion-card
      variant="default"
      className="motion-card group flex h-full flex-col overflow-hidden p-0 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-brand/50 hover:shadow-raised"
    >
      <div className="border-b border-border bg-surface-alt/60 p-6">
        <div className="flex items-start justify-between gap-4">
          <span
            aria-hidden
            className="grid size-11 place-items-center rounded-[var(--radius-control)] bg-brand/15 text-brand"
          >
            <Icon className="size-5" />
          </span>
          {item.badge && <Badge variant="premium">{item.badge}</Badge>}
        </div>
        <Heading as="h3" size="h4" className="mt-6">
          {item.title}
        </Heading>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          {item.description}
        </p>
      </div>
      <div className="flex flex-1 flex-col p-6">
        {item.when && (
          <div className="border-l-2 border-brand/60 pl-4">
            <p className="text-xs font-semibold uppercase tracking-[.1em] text-muted-foreground">
              Quando faz sentido
            </p>
            <p className="mt-2 text-sm leading-6 text-foreground">{item.when}</p>
          </div>
        )}
        {item.benefit && (
          <p className="mt-6 text-sm font-medium leading-6 text-foreground">
            {item.benefit}
          </p>
        )}
        {item.cta && (
          <Button
            variant="ghost"
            size="sm"
            className="mt-auto self-start pt-7"
            onClick={() => navigate(appRoutes[item.cta!.destination])}
          >
            {item.cta.label}
          </Button>
        )}
      </div>
    </Card>
  );
}
