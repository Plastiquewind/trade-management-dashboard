import { QueryClient } from "@tanstack/react-query";

/**
 * Query client for the app. Data is reloaded only when a query is first used or invalidated after a change,
 * not when the window regains focus or the network reconnects.
 */
export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
      },
    },
  });
}
