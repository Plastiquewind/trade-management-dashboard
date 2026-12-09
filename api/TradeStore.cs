using System.Collections.Concurrent;

namespace TradeApi;

/// <summary>
/// Storage abstraction for trades. Endpoints depend on this rather than on a concrete collection,
/// so the in-memory implementation can later be replaced by a database-backed one.
/// </summary>
public interface ITradeStore
{
    /// <summary>Returns a point-in-time snapshot of all trades, newest first.</summary>
    IReadOnlyList<Trade> GetAll();
}

/// <summary>
/// Thread-safe in-memory store. ASP.NET Core serves requests concurrently and the store is a singleton,
/// so the original shared <see cref="List{T}"/> could be corrupted by simultaneous writes.
/// <see cref="ConcurrentDictionary{TKey,TValue}"/> gives lock-free reads, O(1) lookup by id and
/// (used later for closing trades) atomic compare-and-swap updates via <c>TryUpdate</c>.
/// </summary>
public sealed class InMemoryTradeStore : ITradeStore
{
    private readonly ConcurrentDictionary<Guid, Trade> _trades;

    public InMemoryTradeStore(IEnumerable<Trade> seed)
    {
        _trades = new ConcurrentDictionary<Guid, Trade>(seed.Select(t => KeyValuePair.Create(t.Id, t)));
    }

    public IReadOnlyList<Trade> GetAll() =>
        // Values returns a consistent snapshot copy, so concurrent writes cannot affect the result.
        // Sort on the DateTimeOffset itself (not a formatted string), with Id as a deterministic tie-breaker.
        _trades.Values
            .OrderByDescending(t => t.CreatedAt)
            .ThenBy(t => t.Id)
            .ToArray();
}
