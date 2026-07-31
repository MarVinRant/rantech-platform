import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui";
import { navigationConfig, type NavigationItem } from "@/config/navigation";
import type { AppPath } from "@/config/routes";
import { cn } from "@/lib/cn";
import { navigate, usePathname } from "@/lib/router";
import { Logo } from "./Logo";

function NavLink({
  item,
  active,
  mobile = false,
  onNavigate
}: {
  item: NavigationItem;
  active: boolean;
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <a
      href={item.href}
      aria-current={active ? "page" : undefined}
      onClick={(event) => {
        event.preventDefault();
        navigate(item.href as AppPath);
        onNavigate?.();
      }}
      className={cn(
        "rounded-[var(--radius-control)] px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active ? "text-brand" : "text-muted-foreground hover:text-foreground",
        mobile && "w-full px-4 py-3 text-base"
      )}
    >
      {item.label}
    </a>
  );
}

/** Sticky global header with one route subscription and keyboard-safe mobile disclosure. */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const cta = navigationConfig.cta;

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      data-component="navbar"
      className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 rounded-md bg-brand px-3 py-2 text-sm font-semibold text-brand-foreground"
      >
        Pular para conteúdo
      </a>
      <div className="mx-auto flex h-16 max-w-[var(--container-wide)] items-center justify-between px-[var(--page-gutter)]">
        <Logo />
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 lg:flex"
        >
          {navigationConfig.primary.map((item) => (
            <NavLink key={item.route} item={item} active={pathname === item.href} />
          ))}
        </nav>
        <div className="hidden lg:block">
          <Button
            variant="diagnostic"
            size="sm"
            onClick={() => navigate(cta.href as AppPath)}
          >
            {cta.label}
          </Button>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <X aria-hidden className="size-5" />
          ) : (
            <Menu aria-hidden className="size-5" />
          )}
        </Button>
      </div>
      {open && (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-background lg:hidden"
        >
          <nav
            aria-label="Navegação móvel"
            className="mx-auto flex max-w-[var(--container-wide)] flex-col px-[var(--page-gutter)] py-3"
          >
            {navigationConfig.primary.map((item) => (
              <NavLink
                key={item.route}
                item={item}
                active={pathname === item.href}
                mobile
                onNavigate={() => setOpen(false)}
              />
            ))}
            <Button
              variant="diagnostic"
              className="mt-2 w-full"
              onClick={() => {
                navigate(cta.href as AppPath);
                setOpen(false);
              }}
            >
              {cta.label}
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
