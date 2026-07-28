import { Container, Grid, Heading, Section } from "@/components/ui";
import { homeSectionIds, socialProofContent } from "@/content/home";
import { SectionTransition, TrustPillar } from "./storytelling";
/** First narrative chapter: practical reasons to trust the process, not invented authority. */
export function SocialProofSection() {
  const id = homeSectionIds.socialProof;
  return (
    <Section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative overflow-hidden py-16 md:py-20"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent"
      />
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-end">
          <div className="max-w-xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[.12em] text-brand">
              {socialProofContent.eyebrow}
            </p>
            <Heading id={`${id}-title`} as="h2" size="h2">
              {socialProofContent.title}
            </Heading>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            {socialProofContent.description}
          </p>
        </div>
        <Grid columns={3} className="mt-10">
          {socialProofContent.items.map((item) => (
            <TrustPillar key={item.title} item={item} />
          ))}
        </Grid>
        <SectionTransition>{socialProofContent.bridge}</SectionTransition>
      </Container>
    </Section>
  );
}
