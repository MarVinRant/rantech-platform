import type { PropsWithChildren } from "react";
import { Footer } from "./Footer";
import { MainContent } from "./MainContent";
import { Navbar } from "./Navbar";
/** Definitive platform frame. Pages supply only their unique main content. */
export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <MainContent>{children}</MainContent>
      <Footer />
    </div>
  );
}
