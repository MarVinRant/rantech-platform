import { siteConfig } from "@/config/site";
import { appRoutes } from "@/config/routes";
import { navigate } from "@/lib/router";
/** Brand link used by global navigation surfaces. */
export function Logo() {
  return (
    <a
      href={appRoutes.home}
      onClick={(event) => {
        event.preventDefault();
        navigate(appRoutes.home);
      }}
      className="inline-flex items-center gap-2 rounded-[var(--radius-control)] text-lg font-semibold tracking-[-.03em] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span
        aria-hidden
        className="grid size-8 place-items-center rounded-md bg-brand text-sm font-bold text-brand-foreground"
      >
        R
      </span>
      <span>{siteConfig.shortName}</span>
    </a>
  );
}
