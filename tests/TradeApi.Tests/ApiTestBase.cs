using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.AspNetCore.Mvc.Testing;

namespace TradeApi.Tests;

/// <summary>
/// Hosts a fresh in-memory instance of the API for every test.
/// xUnit creates a new test class instance per test, so each test gets its own
/// factory and therefore its own in-memory trade store: tests cannot leak state into each other.
/// </summary>
public abstract class ApiTestBase : IDisposable
{
    protected static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web)
    {
        Converters = { new JsonStringEnumConverter() },
    };

    private readonly WebApplicationFactory<Program> _factory = new();

    protected ApiTestBase()
    {
        Client = _factory.CreateClient();
    }

    protected HttpClient Client { get; }

    public void Dispose()
    {
        Client.Dispose();
        _factory.Dispose();
        GC.SuppressFinalize(this);
    }
}
