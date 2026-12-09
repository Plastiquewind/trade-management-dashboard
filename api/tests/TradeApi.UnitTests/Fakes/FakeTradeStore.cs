using System.Diagnostics.CodeAnalysis;
using TradeApi.Application.Abstractions;
using TradeApi.Domain;

namespace TradeApi.UnitTests.Fakes;

/// <summary>Minimal in-test store: returns exactly the trades it was given, in that order.</summary>
public sealed class FakeTradeStore(params Trade[] trades) : ITradeStore
{
    /// <inheritdoc />
    public IReadOnlyCollection<Trade> GetAll() => trades;

    /// <inheritdoc />
    public bool TryGet(Guid id, [NotNullWhen(true)] out Trade? trade)
    {
        trade = Array.Find(trades, candidate => candidate.Id == id);
        return trade is not null;
    }
}
