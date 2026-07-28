import { createContext } from "react";

export type MotionContextValue = {
  prefersReducedMotion: boolean;
  canAnimate: boolean;
};

export const MotionContext = createContext<MotionContextValue | null>(null);
