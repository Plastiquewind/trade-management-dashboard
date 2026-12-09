import { defineConfig } from "orval";

// Generates the typed API client from the OpenAPI document the API writes on every build.
// Run `npm run generate:api` after changing the API; the output is committed.
export default defineConfig({
  tradeApi: {
    input: {
      target: "../api/openapi/TradeApi.json",
      filters: { tags: ["Trades"] },
    },
    output: {
      mode: "tags-split",
      target: "src/api/generated",
      schemas: "src/api/generated/model",
      client: "react-query",
      httpClient: "fetch",
      clean: true,
      override: {
        mutator: { path: "src/api/customFetch.ts", name: "customFetch" },
        fetch: { includeHttpResponseReturnType: false },
      },
    },
  },
});
