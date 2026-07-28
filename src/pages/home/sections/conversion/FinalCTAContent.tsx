import { ArrowUpRight } from "lucide-react";
import { Badge, Button, Card, Heading } from "@/components/ui";
import type { FinalCtaContent } from "@/content/home";
import { appRoutes } from "@/config/routes";
import { useNavigate } from "@/lib/router";
export function FinalCTAContent({ content }: { content: FinalCtaContent }) {
  const navigate = useNavigate();
  return (
    <Card
      variant="glass"
      className="overflow-hidden border-border/80 bg-surface/90 p-6 shadow-raised md:p-10"
    >
      <div className="max-w-3xl">
        {content.item.badge && <Badge variant="premium">{content.item.badge}</Badge>}
        <Heading as="h2" size="h2" className="mt-5">
          {content.title}
        </Heading>
        <p className="mt-5 text-base leading-7 text-muted-foreground md:text-lg">
          {content.description}
        </p>
        <div className="mt-7 border-l-2 border-brand pl-4">
          <p className="text-sm font-medium text-foreground">{content.reassurance}</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {content.item.description}
          </p>
        </div>
        <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <Button
            size="lg"
            onClick={() => navigate(appRoutes[content.cta.destination])}
          >
            {content.cta.label}
            <ArrowUpRight aria-hidden className="size-4" />
          </Button>
          {content.cta.microcopy && (
            <p className="text-sm text-muted-foreground">{content.cta.microcopy}</p>
          )}
        </div>
      </div>
    </Card>
  );
}
