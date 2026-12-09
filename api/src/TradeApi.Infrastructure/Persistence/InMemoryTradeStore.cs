using System.Collections.Concurrent;
using TradeApi.Application.Abstractions;
using TradeApi.Domain;

namespace TradeApi.Infrastructure.Persistence;

/// <summary>Thread-safe in-memory trade store.</summary>
public sealed class InMemoryTradeStore(IEnumerable<Trade> seed) : ITradeStore
{
    private readonly ConcurrentDictionary<Guid, Trade> _trades =
        new(seed.Select(trade => KeyValuePair.Create(trade.Id, trade)));

    public IReadOnlyCollection<Trade> GetAll() => [.. _trades.Values];
}
