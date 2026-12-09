using TradeApi.Application.Abstractions;
using TradeApi.Application.Features.Trades.ListTrades;
using TradeApi.Infrastructure.Persistence;

namespace TradeApi.Composition;

/// <summary>Composition root: maps interfaces to implementations.</summary>
public static class ServiceRegistration
{
    public static void AddApplication(this IServiceCollection services) =>
        services.AddScoped<IListTradesHandler, ListTradesHandler>();

    public static void AddInfrastructure(this IServiceCollection services) =>
        // Singleton: holds the only copy of the data.
        services.AddSingleton<ITradeStore>(_ => new InMemoryTradeStore(SeedData.Create()));
}
