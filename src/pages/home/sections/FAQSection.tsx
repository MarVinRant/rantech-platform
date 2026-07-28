import { Accordion, Container, Heading, Section } from "@/components/ui";
import { faqContent, homeSectionIds } from "@/content/home";
/** Calm, focused FAQ that resolves common pre-decision questions through the shared Accordion. */
export function FAQSection() {
  const id = homeSectionIds.faq;
  return (
    <Section
      id={id}
      aria-labelledby={`${id}-title`}
      className="bg-surface-alt py-16 md:py-20"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[.12em] text-brand">
            {faqContent.eyebrow}
          </p>
          <Heading id={`${id}-title`} as="h2" size="h2">
            {faqContent.title}
          </Heading>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            {faqContent.description}
          </p>
        </div>
        <Accordion
          className="mx-auto mt-10 max-w-4xl bg-surface shadow-soft"
          items={faqContent.items.map((item, index) => ({
            value: `faq-${index + 1}`,
            title: item.question,
            content: item.answer
          }))}
        />
        <p className="mx-auto mt-10 max-w-2xl border-l-2 border-brand/60 pl-4 text-sm leading-6 text-muted-foreground">
          {faqContent.bridge}
        </p>
      </Container>
    </Section>
  );
}
