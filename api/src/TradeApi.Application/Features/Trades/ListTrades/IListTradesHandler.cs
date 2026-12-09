namespace TradeApi.Application.Features.Trades.ListTrades;

/// <summary>Lists all trades, newest first.</summary>
public interface IListTradesHandler
{
    IReadOnlyList<TradeResponse> Handle();
}
