namespace TradeApi.Application.Common;

/// <summary>Expected failure of a use case.</summary>
/// <param name="Type">Category, used by the host to pick the HTTP status.</param>
/// <param name="Code">Stable machine-readable code, e.g. <c>Trade.NotFound</c>.</param>
/// <param name="Description">Human-readable explanation.</param>
public sealed record ResultError(ErrorType Type, string Code, string Description)
{
    /// <summary>Creates an error of type <see cref="ErrorType.NotFound"/>.</summary>
    /// <param name="code">Stable machine-readable code.</param>
    /// <param name="description">Human-readable explanation.</param>
    public static ResultError NotFound(string code, string description) => new(ErrorType.NotFound, code, description);
}
