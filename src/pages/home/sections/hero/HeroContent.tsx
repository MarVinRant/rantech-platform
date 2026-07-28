import { Badge, Heading } from "@/components/ui";
import type { HeroContent } from "@/content/home";
import { HeroActions } from "./HeroActions";
import { HeroTrust } from "./HeroTrust";
export function HeroContent({ content }: { content: HeroContent }) {
  const [beforeHighlight, afterHighlight] = content.title.split(content.highlight);
  return (
    <div className="relative max-w-3xl">
      <Badge data-hero-intro variant="premium">
        {content.badge}
      </Badge>
      <Heading
        data-hero-intro
        as="h1"
        size="display"
        className="mt-6 max-w-[12ch] text-4xl md:text-5xl xl:text-6xl"
      >
        <span>{beforeHighlight}</span>
        <span className="text-brand">{content.highlight}</span>
        <span>{afterHighlight}</span>
      </Heading>
      <p
        data-hero-intro
        className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl"
      >
        {content.description}
      </p>
      <div data-hero-intro className="mt-8">
        <HeroActions primary={content.primaryCta} secondary={content.secondaryCta} />
      </div>
      <HeroTrust message={content.trust} microcopy={content.primaryCta.microcopy} />
    </div>
  );
}
