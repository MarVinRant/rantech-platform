import { Container, Grid, Heading, Section } from "@/components/ui";
import { homeSectionIds, technologiesContent } from "@/content/home";
import { TechnologyGroup } from "./solutions";

/** Capability architecture: technology remains an understandable means to a business outcome. */
export function TechnologiesSection() {
  const id = homeSectionIds.technologies;
  return (
    <Section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative overflow-hidden py-16 md:py-20"
    >
      <div
        aria-hidden
        className="absolute left-1/2 top-0 -z-10 h-72 w-3/4 -translate-x-1/2 rounded-full bg-brand/5 blur-3xl"
      />
      <Container>
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[.12em] text-brand">
            {technologiesContent.eyebrow}
          </p>
          <Heading id={`${id}-title`} as="h2" size="h2">
            {technologiesContent.title}
          </Heading>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            {technologiesContent.description}
          </p>
        </div>
        <Grid columns={3} className="mt-10">
          {technologiesContent.items.map((item) => (
            <TechnologyGroup key={item.title} item={item} />
          ))}
        </Grid>
        {technologiesContent.bridge && (
          <p className="mt-10 max-w-2xl border-l-2 border-brand/60 pl-4 text-sm leading-6 text-muted-foreground">
            {technologiesContent.bridge}
          </p>
        )}
      </Container>
    </Section>
  );
}
