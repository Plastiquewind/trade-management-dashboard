using TradeApi.Application.Common;

namespace TradeApi.Application.Features.Trades;

/// <summary>Errors returned by trade use cases.</summary>
public static class TradeErrors
{
    /// <summary>No trade has the given id.</summary>
    /// <param name="id">The id that was looked up.</param>
    public static ResultError NotFound(Guid id) => ResultError.NotFound("Trade.NotFound", $"No trade with id '{id}' exists.");
}
