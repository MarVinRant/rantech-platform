import { Grid } from "@/components/ui";
import type { PortfolioCase } from "@/content/home";
import { PortfolioCard } from "./PortfolioCard";
export function PortfolioGrid({
  cases,
  labels
}: {
  cases: PortfolioCase[];
  labels: {
    context: string;
    challenge: string;
    solution: string;
    technologies: string;
  };
}) {
  return (
    <Grid columns={2} className="mt-10">
      {cases.map((item) => (
        <PortfolioCard key={item.id} item={item} labels={labels} />
      ))}
    </Grid>
  );
}
