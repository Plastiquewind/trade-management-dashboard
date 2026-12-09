using Microsoft.AspNetCore.Http.HttpResults;

namespace TradeApi.Features.Health;

public static class HealthEndpoint
{
    public static void MapHealthEndpoint(this IEndpointRouteBuilder endpoints) =>
        endpoints.MapGet("/api/health", Handle).WithName("Health");

    private static Ok<HealthResponse> Handle() => TypedResults.Ok(new HealthResponse("ok"));
}
