import { useListTrades } from "../../../api";
import { TradeTable } from "../TradeTable";

/** Loads the trades from the API and shows them, or the error when loading fails. */
export function TradeList() {
  const { data: trades = [], error } = useListTrades();
  return (
    <>
      {error && (
        <p role="alert" className="error">
          {error.message}
        </p>
      )}
      <section className="panel">
        <h2>Trades</h2>
        <TradeTable trades={trades} />
      </section>
    </>
  );
}
