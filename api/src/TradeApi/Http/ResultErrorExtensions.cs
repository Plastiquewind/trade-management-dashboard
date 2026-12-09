using Microsoft.AspNetCore.Http.HttpResults;
using TradeApi.Application.Common;

namespace TradeApi.Http;

/// <summary>Maps use-case errors to RFC 7807 problem responses.</summary>
public static class ResultErrorExtensions
{
    /// <summary>Creates a problem response with the status for the error type and the error code as <c>code</c>.</summary>
    /// <param name="error">The use-case error.</param>
    /// <exception cref="ArgumentOutOfRangeException">The error type has no HTTP status mapped.</exception>
    public static ProblemHttpResult ToProblem(this ResultError error) =>
        TypedResults.Problem(
            statusCode: ToStatusCode(error.Type),
            detail: error.Description,
            extensions: new Dictionary<string, object?> { ["code"] = error.Code });

    private static int ToStatusCode(ErrorType type) => type switch
    {
        ErrorType.NotFound => StatusCodes.Status404NotFound,
        _ => throw new ArgumentOutOfRangeException(nameof(type), type, "Unmapped error type."),
    };
}
