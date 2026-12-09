using System.Net;
using System.Net.Http.Json;

namespace TradeApi.Tests;

/// <summary>Baseline coverage of the endpoints that existed before any changes.</summary>
public class ExistingEndpointsTests : ApiTestBase
{
    [Fact]
    public async Task Health_ReturnsOk()
    {
        var response = await Client.GetAsync("/api/health");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task ListTrades_ReturnsSeededTrades()
    {
        var trades = await Client.GetFromJsonAsync<Trade[]>("/api/trades", Json);

        Assert.NotNull(trades);
        Assert.Equal(10, trades.Length);
        Assert.All(trades, t => Assert.NotEqual(Guid.Empty, t.Id));
    }

    [Fact]
    public async Task ListTrades_SerializesEnumsAsStrings()
    {
        var body = await Client.GetStringAsync("/api/trades");

        Assert.Contains("\"side\":\"Buy\"", body);
        Assert.Contains("\"status\":\"Open\"", body);
    }
}
