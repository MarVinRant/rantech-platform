import { Container, Heading, Section, Button } from "@/components/ui";
import { homeSectionIds, methodContent } from "@/content/home";
import { appRoutes } from "@/config/routes";
import { useNavigate } from "@/lib/router";
import { MethodStep, SectionTransition } from "./storytelling";
/** Final chapter: a compact, accessible sequence from context to evolution. */
export function MethodSection() {
  const id = homeSectionIds.method;
  const navigate = useNavigate();
  return (
    <Section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative overflow-hidden py-16 md:py-20"
    >
      <Container>
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[.12em] text-brand">
            {methodContent.eyebrow}
          </p>
          <Heading id={`${id}-title`} as="h2" size="h2">
            {methodContent.title}
          </Heading>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            {methodContent.description}
          </p>
        </div>
        <div className="relative mt-10">
          <div
            aria-hidden
            data-method-line
            className="absolute left-[1.25rem] top-8 hidden h-px w-[calc(100%-2.5rem)] bg-gradient-to-r from-brand/70 via-border to-brand/70 lg:block"
          />
          <ol className="grid gap-4 lg:grid-cols-4 lg:gap-5">
            {methodContent.items.map((item, index) => (
              <MethodStep key={item.title} item={item} index={index} />
            ))}
          </ol>
        </div>
        {methodContent.cta && (
          <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <Button onClick={() => navigate(appRoutes[methodContent.cta!.destination])}>
              {methodContent.cta.label}
            </Button>
            {methodContent.cta.microcopy && (
              <p className="text-sm text-muted-foreground">
                {methodContent.cta.microcopy}
              </p>
            )}
          </div>
        )}
        <SectionTransition>{methodContent.bridge}</SectionTransition>
      </Container>
    </Section>
  );
}
