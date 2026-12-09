import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import App from "./App";
import type { TradeResponse } from "./api/generated/model";

function trade(id: string, symbol: string): TradeResponse {
  return {
    id,
    symbol,
    side: "Buy",
    quantity: 1000,
    price: 1.1,
    status: "Open",
    createdAt: "2026-12-09T12:00:00Z",
  };
}

function renderApp() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>,
  );
}

describe("App", () => {
  it("loads trades through the relative API URL and lists trades that share a symbol", async () => {
    const fetchMock = vi.fn().mockResolvedValue(Response.json([trade("1", "EURUSD"), trade("2", "EURUSD")]));
    vi.stubGlobal("fetch", fetchMock);
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});

    renderApp();

    expect(await screen.findAllByText("EURUSD")).toHaveLength(2);
    expect(fetchMock).toHaveBeenCalledWith("/api/trades", expect.objectContaining({ method: "GET" }));
    expect(consoleError).not.toHaveBeenCalled();
    consoleError.mockRestore();
  });

  it("shows the problem detail when loading fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ status: 500, title: "Something went wrong." }), {
          status: 500,
          headers: { "Content-Type": "application/problem+json" },
        }),
      ),
    );

    renderApp();

    expect((await screen.findByRole("alert")).textContent).toBe("Something went wrong.");
  });
});
