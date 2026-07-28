import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
const cardVariants = cva("rounded-[var(--radius-card)] border", { variants: { variant: { default: "border-border bg-card text-card-foreground shadow-soft", interactive: "border-border bg-card text-card-foreground shadow-soft transition duration-200 hover:-translate-y-1 hover:border-brand/50 hover:shadow-raised focus-within:border-brand/50", glass: "border-white/10 bg-surface/75 text-surface-foreground shadow-soft backdrop-blur-md", metric: "border-border bg-surface-alt text-foreground", case: "overflow-hidden border-border bg-card text-card-foreground shadow-soft", service: "border-border bg-card text-card-foreground shadow-soft" }, padding: { none: "", sm: "p-4", md: "p-6", lg: "p-8" } }, defaultVariants: { variant: "default", padding: "md" } });
export interface CardProps extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariants> {}
/** Surface primitive; put a real link or button inside for interaction. */
export const Card = forwardRef<HTMLDivElement, CardProps>(({ className, variant, padding, ...props }, ref) => <div ref={ref} className={cn(cardVariants({ variant, padding }), className)} {...props} />);
Card.displayName = "Card";
