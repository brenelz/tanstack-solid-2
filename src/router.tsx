import { createRouter as createTanStackRouter } from '@tanstack/solid-router';

import { routeTree } from './routeTree.gen';
import { setupRouterSsrQueryIntegration } from '@tanstack/solid-router-ssr-query';
import { QueryClient } from '@tanstack/solid-query';

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createTanStackRouter({
    routeTree,
    context: { queryClient },
    defaultPreload: 'intent',
    scrollRestoration: true,
    defaultErrorComponent: () => <div>Error</div>,
    defaultNotFoundComponent: () => <div>Not Found</div>
  });

  setupRouterSsrQueryIntegration({ router, queryClient });

  return router;
};

declare module '@tanstack/solid-router' {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
