namespace TradeApi.Application.Common;

/// <summary>Category of a <see cref="ResultError"/>; the host maps it to an HTTP status.</summary>
public enum ErrorType
{
    /// <summary>The requested resource does not exist.</summary>
    NotFound,
}
