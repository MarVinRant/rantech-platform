import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
export interface ContainerProps extends HTMLAttributes<HTMLDivElement> { size?: "content" | "wide" | "full" }
/** Horizontal constraint with responsive gutters. */
export const Container = forwardRef<HTMLDivElement, ContainerProps>(({ className, size = "content", ...props }, ref) => <div ref={ref} className={cn("mx-auto w-full px-[var(--page-gutter)]", size === "content" && "max-w-[var(--container-content)]", size === "wide" && "max-w-[var(--container-wide)]", className)} {...props} />);
Container.displayName = "Container";
