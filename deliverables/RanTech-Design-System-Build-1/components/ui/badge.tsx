import { cva, type VariantProps } from "class-variance-authority";
import { type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
const badgeVariants = cva("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold leading-none", { variants: { variant: { neutral: "bg-muted text-muted-foreground", premium: "bg-brand/15 text-brand ring-1 ring-inset ring-brand/30", live: "bg-success/15 text-success ring-1 ring-inset ring-success/30", recommended: "bg-info/15 text-info ring-1 ring-inset ring-info/30" } }, defaultVariants: { variant: "neutral" } });
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}
/** Compact non-interactive status or category label. */
export function Badge({ className, variant, ...props }: BadgeProps) { return <span className={cn(badgeVariants({ variant }), className)} {...props} />; }
