using System.Text.Json.Serialization;
using TradeApi.Composition;
using TradeApi.Features.Health;
using TradeApi.Features.Trades;
using TradeApi.Http;

var builder = WebApplication.CreateBuilder(args);
builder.Services.ConfigureHttpJsonOptions(options => options.SerializerOptions.Converters.Add(new JsonStringEnumConverter()));
builder.Services.AddProblemDetails();
// Binding failures (e.g. malformed JSON) always throw, so BadRequestExceptionHandler answers them the same way in every environment.
builder.Services.Configure<RouteHandlerOptions>(options => options.ThrowOnBadRequest = true);
builder.Services.AddExceptionHandler<BadRequestExceptionHandler>();
builder.Services.AddApplication();
builder.Services.AddInfrastructure();

var app = builder.Build();

// Exceptions and empty error responses become RFC 7807 problem details.
app.UseExceptionHandler();
app.UseStatusCodePages();

app.MapHealthEndpoint();
app.MapTradesEndpoints();

app.Run();
