using TradeApi.Domain;

namespace TradeApi.Application.Abstractions;

/// <summary>Storage port for trades.</summary>
public interface ITradeStore
{
    /// <summary>Snapshot of all trades, unordered.</summary>
    IReadOnlyCollection<Trade> GetAll();
}
