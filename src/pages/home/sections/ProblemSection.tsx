import { Container, Grid, Heading, Section } from "@/components/ui";
import { homeSectionIds, problemsContent } from "@/content/home";
import { ProblemCard, SectionTransition } from "./storytelling";
/** Second chapter: familiar operational friction reframed as an opportunity to evolve. */
export function ProblemSection() {
  const id = homeSectionIds.problem;
  return (
    <Section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative overflow-hidden bg-surface-alt py-16 md:py-20"
    >
      <div
        aria-hidden
        className="absolute right-0 top-0 -z-0 size-72 rounded-full bg-brand/5 blur-3xl"
      />
      <Container>
        <div className="relative max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[.12em] text-brand">
            {problemsContent.eyebrow}
          </p>
          <Heading id={`${id}-title`} as="h2" size="h2">
            {problemsContent.title}
          </Heading>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            {problemsContent.description}
          </p>
        </div>
        <Grid columns={2} className="relative mt-10">
          {problemsContent.items.map((item) => (
            <ProblemCard key={item.title} item={item} />
          ))}
        </Grid>
        <SectionTransition>{problemsContent.bridge}</SectionTransition>
      </Container>
    </Section>
  );
}
