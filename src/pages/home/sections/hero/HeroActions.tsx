import { Button } from "@/components/ui";
import type { HomeCta } from "@/content/home";
import { appRoutes } from "@/config/routes";
import { useNavigate } from "@/lib/router";
export interface HeroActionsProps {
  primary: HomeCta;
  secondary: HomeCta;
}
/** Hero conversion actions, backed by the central route configuration. */
export function HeroActions({ primary, secondary }: HeroActionsProps) {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Button size="lg" onClick={() => navigate(appRoutes[primary.destination])}>
        {primary.label}
      </Button>
      <Button
        variant="outline"
        size="lg"
        onClick={() => navigate(appRoutes[secondary.destination])}
      >
        {secondary.label}
      </Button>
    </div>
  );
}
