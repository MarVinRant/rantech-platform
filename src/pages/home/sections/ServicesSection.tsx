import { Button, Container, Grid, Heading, Section } from "@/components/ui";
import { homeSectionIds, servicesContent } from "@/content/home";
import { appRoutes } from "@/config/routes";
import { useNavigate } from "@/lib/router";
import { ServiceCard } from "./solutions";

/** Need-led service architecture with a clear path to the initial diagnosis. */
export function ServicesSection() {
  const id = homeSectionIds.services;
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
              {servicesContent.eyebrow}
            </p>
            <Heading id={`${id}-title`} as="h2" size="h2">
              {servicesContent.title}
            </Heading>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            {servicesContent.description}
          </p>
        </div>
        <Grid columns={4} className="mt-10">
          {servicesContent.items.map((item) => (
            <ServiceCard key={item.title} item={item} />
          ))}
        </Grid>
        {servicesContent.cta && (
          <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <Button
              onClick={() => navigate(appRoutes[servicesContent.cta!.destination])}
            >
              {servicesContent.cta.label}
            </Button>
            {servicesContent.cta.microcopy && (
              <p className="text-sm text-muted-foreground">
                {servicesContent.cta.microcopy}
              </p>
            )}
          </div>
        )}
        {servicesContent.bridge && (
          <p className="mt-10 max-w-2xl border-l-2 border-brand/60 pl-4 text-sm leading-6 text-muted-foreground">
            {servicesContent.bridge}
          </p>
        )}
      </Container>
    </Section>
  );
}
