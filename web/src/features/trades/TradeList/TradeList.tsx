import { useListTrades } from "../../../api";
import { EmptyMessage, ErrorMessage, LoadingMessage } from "../../../components";
import { TradeTable } from "../TradeTable";

/** Loads the trades from the API and shows them, or a loading, error or empty message in their place. */
export function TradeList() {
  const { data: trades, error, isPending } = useListTrades();
  return (
    <section className="panel" aria-labelledby="trades-heading">
      <h2 id="trades-heading">Trades</h2>
      {isPending ? (
        <LoadingMessage message="Loading trades…" />
      ) : error ? (
        <ErrorMessage message={error.message} />
      ) : trades.length === 0 ? (
        <EmptyMessage message="No trades yet." />
      ) : (
        <TradeTable trades={trades} />
      )}
    </section>
  );
}
