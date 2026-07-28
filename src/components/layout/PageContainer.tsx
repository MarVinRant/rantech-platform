import { forwardRef, type HTMLAttributes } from "react";
import { Container } from "@/components/ui";
export interface PageContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: "content" | "wide" | "full";
}
/** Standard horizontal boundary for every page-level region. */
export const PageContainer = forwardRef<HTMLDivElement, PageContainerProps>(
  (props, ref) => <Container ref={ref} {...props} />
);
PageContainer.displayName = "PageContainer";
