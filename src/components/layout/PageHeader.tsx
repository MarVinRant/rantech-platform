import type { ReactNode } from "react";
import { Heading } from "@/components/ui";
import { cn } from "@/lib/cn";
export interface PageHeaderProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
}
/** Optional, content-agnostic page heading. Future pages pass their own copy. */
export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  className
}: PageHeaderProps) {
  return (
    <header className={cn("max-w-3xl", className)}>
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[.12em] text-brand">
          {eyebrow}
        </p>
      )}
      <Heading as="h1" size="h1">
        {title}
      </Heading>
      {description && (
        <p className="mt-4 text-lg leading-8 text-muted-foreground">{description}</p>
      )}
      {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
    </header>
  );
}
