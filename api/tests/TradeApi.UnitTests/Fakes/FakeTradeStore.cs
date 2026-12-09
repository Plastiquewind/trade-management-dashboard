using System.Diagnostics.CodeAnalysis;
using TradeApi.Application.Abstractions;
using TradeApi.Domain;

namespace TradeApi.UnitTests.Fakes;

/// <summary>Minimal in-test store: returns exactly the trades it holds, in insertion order.</summary>
public sealed class FakeTradeStore(params Trade[] trades) : ITradeStore
{
    private readonly List<Trade> _trades = [.. trades];

    /// <inheritdoc />
    public IReadOnlyCollection<Trade> GetAll() => _trades;

    /// <inheritdoc />
    public bool TryGet(Guid id, [NotNullWhen(true)] out Trade? trade)
    {
        trade = _trades.Find(candidate => candidate.Id == id);
        return trade is not null;
    }

    /// <inheritdoc />
    public void Add(Trade trade) => _trades.Add(trade);
}
