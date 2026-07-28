import { useLayoutEffect, type DependencyList, type RefObject } from "react";
import { gsap } from "gsap";

type GsapSetup = () => void | (() => void);

export function useGsapContext<T extends HTMLElement>(
  scope: RefObject<T | null>,
  setup: GsapSetup,
  dependencies: DependencyList = []
) {
  useLayoutEffect(() => {
    if (!scope.current) {
      return undefined;
    }

    let cleanup: void | (() => void);
    const context = gsap.context(() => {
      cleanup = setup();
    }, scope);

    return () => {
      cleanup?.();
      context.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
}
