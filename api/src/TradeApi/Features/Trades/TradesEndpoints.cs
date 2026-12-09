using TradeApi.Features.Trades.ListTrades;

namespace TradeApi.Features.Trades;

/// <summary>Wires every trade use case (slice) into the <c>/api/trades</c> route group.</summary>
public static class TradesEndpoints
{
    public static void MapTradesEndpoints(this IEndpointRouteBuilder endpoints)
    {
        var group = endpoints.MapGroup("/api/trades").WithTags("Trades");

        group.MapListTrades();
        // TODO: GET /api/trades/{id}
        // TODO: POST /api/trades with validation and appropriate HTTP status
        // TODO: PATCH /api/trades/{id}/close (must reject already-closed trades)
    }
}
