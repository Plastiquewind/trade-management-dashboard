import { screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { makeTrade } from "../../../test/makeTrade";
import { renderWithQueryClient } from "../../../test/renderWithQueryClient";
import { TradeList } from "./TradeList";

function tradesPanel() {
  return screen.getByRole("region", { name: "Trades" });
}

describe("TradeList", () => {
  it("loads trades through the relative API URL and lists trades that share a symbol", async () => {
    const fetchMock = vi.fn().mockResolvedValue(Response.json([makeTrade("1", "EURUSD"), makeTrade("2", "EURUSD")]));
    vi.stubGlobal("fetch", fetchMock);
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});

    renderWithQueryClient(<TradeList />);

    expect(await screen.findAllByText("EURUSD")).toHaveLength(2);
    expect(fetchMock).toHaveBeenCalledWith("/api/trades", expect.objectContaining({ method: "GET" }));
    expect(consoleError).not.toHaveBeenCalled();
    consoleError.mockRestore();
  });

  it("shows a loading message and no table while the trades load", () => {
    vi.stubGlobal("fetch", vi.fn().mockReturnValue(new Promise(() => {})));

    renderWithQueryClient(<TradeList />);

    expect(within(tradesPanel()).getByRole("status").textContent).toBe("Loading trades…");
    expect(screen.queryByRole("table")).toBeNull();
  });

  it("shows the problem detail in the trades panel and no table when loading fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ status: 500, title: "Something went wrong." }), {
          status: 500,
          headers: { "Content-Type": "application/problem+json" },
        }),
      ),
    );

    renderWithQueryClient(<TradeList />);

    expect((await within(tradesPanel()).findByRole("alert")).textContent).toBe("Something went wrong.");
    expect(screen.queryByRole("table")).toBeNull();
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("shows a message and no table when there are no trades", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json([])));

    renderWithQueryClient(<TradeList />);

    expect(await within(tradesPanel()).findByText("No trades yet.")).toBeDefined();
    expect(screen.queryByRole("table")).toBeNull();
  });
});
