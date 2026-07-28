import { useCallback, useEffect, useState } from "react";
import type { AppPath } from "@/config/routes";

export function navigate(to: AppPath) {
  if (window.location.pathname !== to) {
    window.history.pushState({}, "", to);
    window.dispatchEvent(new PopStateEvent("popstate"));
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
