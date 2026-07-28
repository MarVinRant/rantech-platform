import { Button, Container, Heading, Section } from "@/components/ui";
import { homeSectionIds, portfolioContent } from "@/content/home";
import { appRoutes } from "@/config/routes";
import { useNavigate } from "@/lib/router";
import { PortfolioGrid } from "./portfolio";

/** Scalable case showcase: publication structure is ready before real case data is available. */
export function PortfolioSection() {
  const id = homeSectionIds.portfolio;
  const navigate = useNavigate();

  return (
    <Section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative overflow-hidden bg-surface-alt py-16 md:py-20"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent"
      />
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-end">
          <div className="max-w-xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[.12em] text-brand">
              {portfolioContent.eyebrow}
            </p>
            <Heading id={`${id}-title`} as="h2" size="h2">
              {portfolioContent.title}
            </Heading>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            {portfolioContent.description}
          </p>
        </div>
        <PortfolioGrid
          cases={portfolioContent.cases}
          labels={portfolioContent.labels}
        />
        <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <Button onClick={() => navigate(appRoutes[portfolioContent.cta.destination])}>
            {portfolioContent.cta.label}
          </Button>
          {portfolioContent.cta.microcopy && (
            <p className="text-sm text-muted-foreground">
              {portfolioContent.cta.microcopy}
            </p>
          )}
        </div>
        <p className="mt-10 max-w-2xl border-l-2 border-brand/60 pl-4 text-sm leading-6 text-muted-foreground">
          {portfolioContent.bridge}
        </p>
      </Container>
    </Section>
  );
}
