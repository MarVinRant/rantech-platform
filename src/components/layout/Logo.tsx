import logoDark from "@/assets/brand/official/logo-horizontal-dark.svg";
import logoLight from "@/assets/brand/official/logo-horizontal-light.svg";
import { appRoutes } from "@/config/routes";
import { navigate } from "@/lib/router";

/** Official RanTech brand link, respecting the approved light and dark artwork. */
export function Logo() {
  return (
    <a
      href={appRoutes.home}
      onClick={(event) => {
        event.preventDefault();
        navigate(appRoutes.home);
      }}
      className="inline-flex min-w-[120px] rounded-[var(--radius-control)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <img
        src={logoDark}
        alt="RanTech"
        width="149"
        height="40"
        className="h-10 w-auto dark:hidden"
      />
      <img
        src={logoLight}
        alt=""
        aria-hidden="true"
        width="149"
        height="40"
        className="hidden h-10 w-auto dark:block"
      />
    </a>
  );
}
