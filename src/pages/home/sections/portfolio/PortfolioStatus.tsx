import { Badge } from "@/components/ui";
import type { PortfolioStatus as PortfolioStatusValue } from "@/content/home";
const variants: Record<PortfolioStatusValue, "neutral" | "live" | "recommended"> = {
  Publicado: "live",
  "Em desenvolvimento": "recommended",
  "Em breve": "neutral"
};
/** Status remains explicit, so no placeholder is mistaken for a published case. */
export function PortfolioStatus({ status }: { status: PortfolioStatusValue }) {
  return <Badge variant={variants[status]}>{status}</Badge>;
}
