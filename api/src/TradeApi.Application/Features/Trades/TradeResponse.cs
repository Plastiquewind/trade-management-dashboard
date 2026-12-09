using TradeApi.Domain;

namespace TradeApi.Application.Features.Trades;

/// <summary>API representation of a trade.</summary>
public record TradeResponse(
    Guid Id,
    string Symbol,
    TradeSide Side,
    decimal Quantity,
    decimal Price,
    TradeStatus Status,
    DateTimeOffset CreatedAt)
{
    public static TradeResponse FromDomain(Trade trade) =>
        new(trade.Id, trade.Symbol, trade.Side, trade.Quantity, trade.Price, trade.Status, trade.CreatedAt);
}
