import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
export interface GridProps extends HTMLAttributes<HTMLDivElement> { columns?: 1 | 2 | 3 | 4; }
/** Responsive content grid; it collapses naturally on narrow viewports. */
export const Grid = forwardRef<HTMLDivElement, GridProps>(({ className, columns = 3, ...props }, ref) => <div ref={ref} className={cn("grid gap-[var(--grid-gap)]", columns === 1 && "grid-cols-1", columns === 2 && "grid-cols-1 md:grid-cols-2", columns === 3 && "grid-cols-1 md:grid-cols-2 lg:grid-cols-3", columns === 4 && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4", className)} {...props} />);
Grid.displayName = "Grid";
