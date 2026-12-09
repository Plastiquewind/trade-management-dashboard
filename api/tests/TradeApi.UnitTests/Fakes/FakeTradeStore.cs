using TradeApi.Application.Abstractions;
using TradeApi.Domain;

namespace TradeApi.UnitTests.Fakes;

/// <summary>Minimal in-test store: returns exactly the trades it was given, in that order.</summary>
public sealed class FakeTradeStore(params Trade[] trades) : ITradeStore
{
    public IReadOnlyCollection<Trade> GetAll() => trades;
}
