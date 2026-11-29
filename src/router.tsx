import { QueryClient } from "@tanstack/react-query";
import { createRouter, type AnyRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { localeRewrite } from "./lib/i18n/router-rewrite";

export const getRouter = () => {
  const queryClient = new QueryClient();

  let instance: AnyRouter | undefined;
  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    rewrite: localeRewrite(() => instance),
  });
  instance = router;

  return router;
};
