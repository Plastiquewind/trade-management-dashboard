using Microsoft.AspNetCore.Http.HttpResults;
using TradeApi.Application.Features.Trades;
using TradeApi.Application.Features.Trades.ListTrades;

namespace TradeApi.Features.Trades.ListTrades;

public static class ListTradesEndpoint
{
    public static void MapListTrades(this RouteGroupBuilder group) =>
        group.MapGet(string.Empty, Handle).WithName("ListTrades");

    private static Ok<IReadOnlyList<TradeResponse>> Handle(IListTradesHandler handler) =>
        TypedResults.Ok(handler.Handle());
}
