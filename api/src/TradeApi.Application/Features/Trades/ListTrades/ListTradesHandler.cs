using TradeApi.Application.Abstractions;

namespace TradeApi.Application.Features.Trades.ListTrades;

public sealed class ListTradesHandler(ITradeStore store) : IListTradesHandler
{
    // Id breaks timestamp ties, keeping the order deterministic.
    public IReadOnlyList<TradeResponse> Handle() =>
    [
        .. store.GetAll()
            .OrderByDescending(trade => trade.CreatedAt)
            .ThenBy(trade => trade.Id)
            .Select(TradeResponse.FromDomain),
    ];
}
