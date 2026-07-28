import { useContext } from "react";

import { MotionContext } from "@/providers/motion-context";

export function useMotionPreferences() {
  const context = useContext(MotionContext);

  if (!context) {
    throw new Error("useMotionPreferences must be used within MotionProvider");
  }

  return context;
}
