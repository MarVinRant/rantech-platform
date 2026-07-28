import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui";
export function DiagnosticFlow({
  steps
}: {
  steps: { label: string; description: string }[];
}) {
  return (
    <ol className="grid gap-3 md:grid-cols-3">
      {steps.map((step, index) => (
        <li key={step.label} className="relative">
          <Card variant="glass" className="h-full border-border/80 bg-surface/80 p-5">
            <span aria-hidden className="font-mono text-xs font-semibold text-brand">
              0{index + 1}
            </span>
            <p className="mt-4 text-sm font-semibold text-foreground">{step.label}</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {step.description}
            </p>
          </Card>
          {index < steps.length - 1 && (
            <ArrowRight
              aria-hidden
              className="absolute -right-5 top-1/2 z-10 hidden size-4 -translate-y-1/2 text-brand md:block"
            />
          )}
        </li>
      ))}
    </ol>
  );
}
