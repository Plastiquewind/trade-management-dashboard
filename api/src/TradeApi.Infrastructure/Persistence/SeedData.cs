using TradeApi.Domain;

namespace TradeApi.Infrastructure.Persistence;

public static class SeedData
{
    private static readonly string[] Symbols = ["EURUSD", "GBPUSD", "USDJPY", "XAUUSD", "BTCUSD"];

    public static IReadOnlyList<Trade> Create() =>
    [
        .. Enumerable.Range(0, 10).Select(i => new Trade(
            Guid.NewGuid(),
            Symbols[i % Symbols.Length],
            i % 2 == 0 ? TradeSide.Buy : TradeSide.Sell,
            1000m * (i + 1),
            1.05m + i * 0.025m,
            i % 3 == 0 ? TradeStatus.Closed : TradeStatus.Open,
            DateTimeOffset.UtcNow.AddHours(-i * 3))),
    ];
}
