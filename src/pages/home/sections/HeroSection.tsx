import { Container, Section } from "@/components/ui";
import { heroContent, homeSectionIds } from "@/content/home";
import { HeroContent, HeroVisual } from "./hero";

/** Premium Home opening. It keeps content, conversion actions and visual composition separate. */
export function HeroSection() {
  const id = homeSectionIds.hero;

  return (
    <Section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative isolate overflow-hidden py-16 md:py-24 xl:py-28"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_30%,hsl(var(--brand)_/_0.13),transparent_29rem),linear-gradient(180deg,hsl(var(--background)),hsl(var(--surface-alt)_/_0.5))]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent"
      />
      <Container size="wide">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(24rem,0.92fr)] lg:gap-16 xl:gap-20">
          <HeroContent content={heroContent} />
          <HeroVisual visual={heroContent.visual} />
        </div>
      </Container>
    </Section>
  );
}
