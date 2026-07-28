import { Button, Container, Grid, Heading, Section } from "@/components/ui";
import { diagnosticContent, homeSectionIds } from "@/content/home";
import { appRoutes } from "@/config/routes";
import { useNavigate } from "@/lib/router";
import { DiagnosticFlow, DiagnosticInsightCard } from "./conversion";

/** A clear initial conversation, deliberately framed before any solution or proposal. */
export function DiagnosticSection() {
  const id = homeSectionIds.diagnostic;
  const navigate = useNavigate();
  return (
    <Section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative overflow-hidden py-16 md:py-20"
    >
      <div
        aria-hidden
        className="absolute left-1/2 top-0 -z-10 h-80 w-3/4 -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
      />
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end">
          <div className="max-w-xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[.12em] text-brand">
              {diagnosticContent.eyebrow}
            </p>
            <Heading id={`${id}-title`} as="h2" size="h2">
              {diagnosticContent.title}
            </Heading>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            {diagnosticContent.description}
          </p>
        </div>
        <div className="mt-10">
          <DiagnosticFlow steps={diagnosticContent.flow} />
        </div>
        <Grid columns={3} className="mt-6">
          {diagnosticContent.items.map((item) => (
            <DiagnosticInsightCard key={item.title} item={item} />
          ))}
        </Grid>
        <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <Button
            onClick={() => navigate(appRoutes[diagnosticContent.cta.destination])}
          >
            {diagnosticContent.cta.label}
          </Button>
          <p className="text-sm text-muted-foreground">
            {diagnosticContent.cta.microcopy}
          </p>
        </div>
        <p className="mt-10 max-w-2xl border-l-2 border-brand/60 pl-4 text-sm leading-6 text-muted-foreground">
          {diagnosticContent.bridge}
        </p>
      </Container>
    </Section>
  );
}
