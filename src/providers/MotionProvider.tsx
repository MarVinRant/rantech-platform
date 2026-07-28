import { useMemo, type PropsWithChildren } from "react";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { MotionContext } from "@/providers/motion-context";

export function MotionProvider({ children }: PropsWithChildren) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const value = useMemo(
    () => ({
      prefersReducedMotion,
      canAnimate: !prefersReducedMotion
    }),
    [prefersReducedMotion]
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}
