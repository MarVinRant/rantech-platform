import { createElement, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
const styles = { display: "font-display text-4xl font-semibold leading-[1.08] tracking-[-.035em] md:text-6xl", h1: "font-display text-3xl font-semibold leading-[1.08] tracking-[-.03em] md:text-5xl", h2: "font-display text-2xl font-semibold leading-tight tracking-[-.02em] md:text-3xl", h3: "font-display text-xl font-semibold leading-snug tracking-[-.01em]", h4: "font-display text-lg font-semibold leading-snug" } as const;
export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> { as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6"; size?: keyof typeof styles }
/** Editorial heading with visual size separate from outline level. */
export function Heading({ as = "h2", size = "h2", className, ...props }: HeadingProps) { return createElement(as, { className: cn(styles[size], className), ...props }); }
