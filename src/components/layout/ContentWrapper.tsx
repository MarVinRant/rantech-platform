import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
export interface ContentWrapperProps extends HTMLAttributes<HTMLDivElement> {
  width?: "default" | "narrow" | "wide";
}
/** Readable inner width for page content and editorial blocks. */
export const ContentWrapper = forwardRef<HTMLDivElement, ContentWrapperProps>(
  ({ width = "default", className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        width === "default" && "max-w-3xl",
        width === "narrow" && "max-w-xl",
        width === "wide" && "max-w-5xl",
        className
      )}
      {...props}
    />
  )
);
ContentWrapper.displayName = "ContentWrapper";
