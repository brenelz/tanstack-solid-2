import { createRouter as createTanStackRouter } from '@tanstack/solid-router';

import { routeTree } from './routeTree.gen';

export const getRouter = () => {
  const router = createTanStackRouter({
    routeTree,
    defaultPreload: 'intent',
    scrollRestoration: true,
    defaultErrorComponent: () => <div>Error</div>,
    defaultNotFoundComponent: () => <div>Not Found</div>
  });

  return router;
};

declare module '@tanstack/solid-router' {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
