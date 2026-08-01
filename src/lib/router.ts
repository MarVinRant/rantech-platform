import { useCallback, useEffect, useState } from "react";
import type { AppPath } from "@/config/routes";

export function navigate(to: AppPath) {
  const [, hash] = to.split("#");
  if (`${window.location.pathname}${window.location.hash}` !== to) {
    window.history.pushState({}, "", to);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }
  if (hash) {
    window.requestAnimationFrame(() =>
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" })
    );
  }
}

export function navigateToHref(href: string) {
  const [path, hash] = href.split("#");
  const targetPath = (path || window.location.pathname) as AppPath;
  navigate(targetPath);
  if (hash) {
    window.requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

export function usePathname() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  useEffect(() => {
    const update = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
  }, []);
  return pathname;
}

export function useNavigate() {
  return useCallback((to: AppPath) => navigate(to), []);
}
