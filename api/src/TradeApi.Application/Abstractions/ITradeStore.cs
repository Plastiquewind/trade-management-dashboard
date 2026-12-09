using System.Diagnostics.CodeAnalysis;
using TradeApi.Domain;

namespace TradeApi.Application.Abstractions;

/// <summary>Storage port for trades.</summary>
public interface ITradeStore
{
    /// <summary>Snapshot of all trades, unordered.</summary>
    IReadOnlyCollection<Trade> GetAll();

    /// <summary>Looks up a trade by id.</summary>
    /// <param name="id">Id of the trade.</param>
    /// <param name="trade">The trade if found; otherwise <c>null</c>.</param>
    /// <returns><c>true</c> if a trade with <paramref name="id"/> exists.</returns>
    bool TryGet(Guid id, [NotNullWhen(true)] out Trade? trade);

    /// <summary>Stores a new trade.</summary>
    /// <param name="trade">The trade to store.</param>
    /// <exception cref="InvalidOperationException">A trade with the same id already exists.</exception>
    void Add(Trade trade);
}
