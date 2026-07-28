import {
  Badge,
  Button,
  Card,
  Container,
  Grid,
  Heading,
  Section
} from "@/components/ui";
import type { NarrativeSectionContent } from "@/content/home";
export interface PlaceholderSectionProps {
  id: string;
  content: NarrativeSectionContent;
  columns?: 2 | 3 | 4;
  variant?: "default" | "muted";
}
/** Content-driven Home section frame. It has no motion or product behavior. */
export function PlaceholderSection({
  id,
  content,
  columns = 3,
  variant = "default"
}: PlaceholderSectionProps) {
  return (
    <Section
      id={id}
      aria-labelledby={`${id}-title`}
      className={variant === "muted" ? "bg-surface-alt" : undefined}
    >
      <Container>
        <div className="max-w-3xl">
          {content.eyebrow && (
            <p className="mb-3 text-sm font-semibold uppercase tracking-[.12em] text-brand">
              {content.eyebrow}
            </p>
          )}
          <Heading id={`${id}-title`} as="h2" size="h2">
            {content.title}
          </Heading>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            {content.description}
          </p>
        </div>
        <Grid columns={columns} className="mt-8">
          {content.items.map((item) => (
            <Card key={item.title} variant="default" className="h-full">
              <div className="flex items-start justify-between gap-3">
                <Heading as="h3" size="h4">
                  {item.title}
                </Heading>
                {item.badge && <Badge variant="neutral">{item.badge}</Badge>}
              </div>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {item.description}
              </p>
              {item.benefit && (
                <p className="mt-4 text-sm font-medium text-foreground">
                  {item.benefit}
                </p>
              )}
              {item.cta && (
                <Button variant="ghost" size="sm" disabled className="mt-5">
                  {item.cta.label}
                </Button>
              )}
            </Card>
          ))}
        </Grid>
        {content.cta && (
          <div className="mt-8">
            <Button disabled>{content.cta.label}</Button>
            {content.cta.microcopy && (
              <p className="mt-3 text-sm text-muted-foreground">
                {content.cta.microcopy}
              </p>
            )}
          </div>
        )}
        {content.bridge && (
          <p className="mt-10 max-w-2xl text-sm leading-6 text-muted-foreground">
            {content.bridge}
          </p>
        )}
      </Container>
    </Section>
  );
}
