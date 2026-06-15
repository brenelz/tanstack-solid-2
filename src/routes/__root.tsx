import type { QueryClient } from '@tanstack/solid-query';
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/solid-router';

interface Context {
  queryClient: QueryClient;
}

const RootComponent = () => (
  <html>
    <head>
      <HeadContent />
    </head>
    <body>
      <Outlet />
      <Scripts />
    </body>
  </html>
);

export const Route = createRootRouteWithContext<Context>()({
  shellComponent: RootComponent,
});
