using System.Text.Json.Serialization;
using TradeApi;

var builder = WebApplication.CreateBuilder(args);
builder.Services.ConfigureHttpJsonOptions(options => options.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
builder.Services.AddProblemDetails();
builder.Services.AddSingleton<ITradeStore>(_ => new InMemoryTradeStore(SeedData.Create()));

var app = builder.Build();

// Unhandled exceptions and bare error status codes (e.g. unmatched routes) are returned as RFC 7807 problem details.
app.UseExceptionHandler();
app.UseStatusCodePages();

app.MapGet("/api/health", () => Results.Ok(new { status = "ok" }));
app.MapGet("/api/trades", (ITradeStore store) => Results.Ok(store.GetAll()));
// TODO: GET /api/trades/{id}
// TODO: POST /api/trades with validation and appropriate HTTP status
// TODO: PATCH /api/trades/{id}/close (must reject already-closed trades)
app.Run();

// Exposes the implicit Program class so integration tests can host the app via WebApplicationFactory<Program>.
public partial class Program { }
