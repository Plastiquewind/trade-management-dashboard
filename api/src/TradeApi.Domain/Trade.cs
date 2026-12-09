namespace TradeApi.Domain;

/// <summary>A trade on a financial instrument.</summary>
/// <param name="Id">Unique identifier.</param>
/// <param name="Symbol">Instrument symbol, e.g. <c>EURUSD</c>.</param>
/// <param name="Side">Buy or sell.</param>
/// <param name="Quantity">Traded amount.</param>
/// <param name="Price">Price per unit.</param>
/// <param name="Status">Open or closed.</param>
/// <param name="CreatedAt">When the trade was created.</param>
public record Trade(
    Guid Id,
    string Symbol,
    TradeSide Side,
    decimal Quantity,
    decimal Price,
    TradeStatus Status,
    DateTimeOffset CreatedAt);
