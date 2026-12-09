using TradeApi.Application.Features.Trades.ListTrades;
using TradeApi.Domain;
using TradeApi.UnitTests.Fakes;

namespace TradeApi.UnitTests.Features.Trades;

public class ListTradesHandlerTests
{
    private static readonly DateTimeOffset Now = new(2026, 12, 9, 12, 0, 0, TimeSpan.Zero);

    [Fact]
    public void Handle_OrdersNewestFirst_AcrossDaysAndMonths()
    {
        var newYear = Trade(Now.AddDays(24));             // 02/01/2027
        var newYearsEve = Trade(Now.AddDays(22));         // 31/12/2026
        var morning = Trade(Now.AddHours(-6));            // 09/12/2026 06:00
        var noon = Trade(Now);                            // 09/12/2026 12:00
        var handler = new ListTradesHandler(new FakeTradeStore(morning, newYearsEve, noon, newYear));

        var result = handler.Handle();

        Assert.Equal([newYear.Id, newYearsEve.Id, noon.Id, morning.Id], result.Select(t => t.Id));
    }

    [Fact]
    public void Handle_BreaksTimestampTiesById()
    {
        var first = Trade(Now, Guid.Parse("00000000-0000-0000-0000-000000000001"));
        var second = Trade(Now, Guid.Parse("00000000-0000-0000-0000-000000000002"));
        var handler = new ListTradesHandler(new FakeTradeStore(second, first));

        var result = handler.Handle();

        Assert.Equal([first.Id, second.Id], result.Select(t => t.Id));
    }

    [Fact]
    public void Handle_MapsAllFields()
    {
        var trade = new Trade(Guid.NewGuid(), "EURUSD", TradeSide.Sell, 1500m, 1.0825m, TradeStatus.Open, Now);
        var handler = new ListTradesHandler(new FakeTradeStore(trade));

        var response = Assert.Single(handler.Handle());

        Assert.Equal(
            (trade.Id, trade.Symbol, trade.Side, trade.Quantity, trade.Price, trade.Status, trade.CreatedAt),
            (response.Id, response.Symbol, response.Side, response.Quantity, response.Price, response.Status, response.CreatedAt));
    }

    private static Trade Trade(DateTimeOffset createdAt, Guid? id = null) =>
        new(id ?? Guid.NewGuid(), "EURUSD", TradeSide.Buy, 1000m, 1.1m, TradeStatus.Open, createdAt);
}
