import { ArrowDown } from "lucide-react";
/** Narrative bridge supplied by the content layer between chapters. */
export function SectionTransition({ children }: { children?: string }) {
  if (!children) return null;
  return (
    <div className="mx-auto mt-10 flex max-w-2xl items-start gap-3 border-l-2 border-brand/60 pl-4">
      <ArrowDown aria-hidden className="mt-0.5 size-4 shrink-0 text-brand" />
      <p className="text-sm leading-6 text-muted-foreground">{children}</p>
    </div>
  );
}
