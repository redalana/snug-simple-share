import type { AnyRouter, LocationRewrite } from "@tanstack/react-router";
import { DEFAULT_LOCALE, localeFromPath, localizePath, stripLocale } from "./locales";

/**
 * /fr/about and /es/about render the /about route; every link the router
 * builds gets the current page's prefix back. The current language is read
 * from the router's own location, which is per request on the server and
 * per tab in the browser.
 */
export function localeRewrite(getRouter: () => AnyRouter | undefined): LocationRewrite {
  return {
    input: ({ url }) => {
      if (localeFromPath(url.pathname) === DEFAULT_LOCALE) return undefined;
      url.pathname = stripLocale(url.pathname);
      return url;
    },
    output: ({ url }) => {
      const router = getRouter();
      const loc = router?.latestLocation ?? router?.state?.location;
      const current = loc ? localeFromPath(loc.publicHref) : DEFAULT_LOCALE;
      if (current === DEFAULT_LOCALE) return undefined;
      const next = localizePath(url.pathname, current);
      if (next === url.pathname) return undefined;
      url.pathname = next;
      return url;
    },
  };
}
