import Lenis from "lenis";
import { useEffect, type PropsWithChildren } from "react";

import { useMotionPreferences } from "@/hooks/useMotionPreferences";

export function LenisProvider({ children }: PropsWithChildren) {
  const { canAnimate } = useMotionPreferences();

  useEffect(() => {
    if (!canAnimate) {
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.9
    });

    let frameId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      frameId = window.requestAnimationFrame(raf);
    };

    frameId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, [canAnimate]);

  return children;
}
