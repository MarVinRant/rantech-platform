import { navigationConfig, type NavigationItem } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { socialConfig } from "@/config/social";
import { Button } from "@/components/ui";
import { navigateToHref } from "@/lib/router";
import { Logo } from "./Logo";
function FooterLink({ item }: { item: NavigationItem }) {
  return (
    <a
      href={item.href}
      onClick={(event) => {
        event.preventDefault();
        navigateToHref(item.href);
      }}
      className="rounded-sm text-sm text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {item.label}
    </a>
  );
}
/** Global footer with configurable navigation, contact and optional social destinations. */
export function Footer() {
  const cta = navigationConfig.cta;
  const socialLinks = [
    { label: "Instagram", href: socialConfig.instagram },
    { label: "LinkedIn", href: socialConfig.linkedin }
  ].filter((item) => item.href);
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-[var(--container-wide)] gap-10 px-[var(--page-gutter)] py-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
            {siteConfig.description}
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-5"
            onClick={() => navigateToHref(cta.href)}
          >
            {cta.label}
          </Button>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-foreground">Navegação</h2>
          <nav
            aria-label="Navegação do rodapé"
            className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3"
          >
            {navigationConfig.footer.map((item) => (
              <FooterLink key={item.href} item={item} />
            ))}
          </nav>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-foreground">Contato</h2>
          <address className="mt-4 grid gap-3 not-italic">
            <a
              className="text-sm text-muted-foreground hover:text-foreground"
              href={`mailto:${siteConfig.contact.email}`}
            >
              {siteConfig.contact.email}
            </a>
            <a
              className="text-sm text-muted-foreground hover:text-foreground"
              href={`tel:${siteConfig.contact.phone.replace(/\D/g, "")}`}
            >
              {siteConfig.contact.phone}
            </a>
            <p className="text-sm text-muted-foreground">
              {siteConfig.contact.location}
            </p>
            <p className="text-sm text-muted-foreground">{siteConfig.contact.hours}</p>
            {socialLinks.length > 0 && (
              <div className="flex gap-4">
                {socialLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </address>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[var(--container-wide)] px-[var(--page-gutter)] py-5 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.copyright}. Todos os direitos
          reservados.
        </div>
      </div>
    </footer>
  );
}
