import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
export interface SectionProps extends HTMLAttributes<HTMLElement> { spacing?: "none" | "sm" | "md" | "lg" }
/** Semantic section wrapper; combine with Container. */
export const Section = forwardRef<HTMLElement, SectionProps>(({ className, spacing = "lg", ...props }, ref) => <section ref={ref} className={cn(spacing === "sm" && "py-10 md:py-14", spacing === "md" && "py-14 md:py-20", spacing === "lg" && "py-[var(--section-space)]", className)} {...props} />);
Section.displayName = "Section";
