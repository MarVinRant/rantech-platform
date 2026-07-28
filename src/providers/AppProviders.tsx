import type { PropsWithChildren } from "react";

import { LenisProvider } from "@/providers/LenisProvider";
import { MotionProvider } from "@/providers/MotionProvider";
import { ThemeProvider } from "@/providers/ThemeProvider";

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <ThemeProvider>
      <MotionProvider>
        <LenisProvider>{children}</LenisProvider>
      </MotionProvider>
    </ThemeProvider>
  );
}
