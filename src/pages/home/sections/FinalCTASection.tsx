import { Container, Section } from "@/components/ui";
import { finalCtaContent, homeSectionIds } from "@/content/home";
import { FinalCTAContent } from "./conversion";
/** Quiet conclusion to the Home journey, with one clear invitation to talk. */
export function FinalCTASection() {
  const id = homeSectionIds.finalCta;
  return (
    <Section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative overflow-hidden py-16 md:py-24"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_30%,hsl(var(--brand)_/_0.12),transparent_34rem)]"
      />
      <Container>
        <FinalCTAContent content={finalCtaContent} />
      </Container>
    </Section>
  );
}
