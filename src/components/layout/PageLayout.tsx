import type { PropsWithChildren } from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { cn } from "@/lib/cn";
export interface PageLayoutProps extends PropsWithChildren {
  size?: "content" | "wide" | "full";
  className?: string;
}
/** Page content boundary; does not impose any product section or page copy. */
export function PageLayout({ children, size = "content", className }: PageLayoutProps) {
  return (
    <PageContainer size={size} className={cn("py-10 md:py-16", className)}>
      {children}
    </PageContainer>
  );
}
