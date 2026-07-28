import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
/** Landmark for unique page content. Exactly one should exist in AppShell. */
export const MainContent = forwardRef<HTMLElement, HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => (
    <main
      ref={ref}
      id="main-content"
      tabIndex={-1}
      className={cn("min-h-[calc(100vh-10rem)] focus:outline-none", className)}
      {...props}
    />
  )
);
MainContent.displayName = "MainContent";
