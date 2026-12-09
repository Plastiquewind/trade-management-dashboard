import { useListTrades } from "./api/generated/trades/trades";
export default function App() {
  const { data: trades = [], error } = useListTrades();
  return (
    <main>
      <h1>Trade Management</h1>
      <p>Build a small, production-minded trading dashboard.</p>
      {error && (
        <p role="alert" className="error">
          {error.message}
        </p>
      )}
      <section className="panel">
        <h2>Trades</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Side</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Status</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {trades.map((t) => (
                <tr key={t.id}>
                  <td>{t.symbol}</td>
                  <td>{t.side}</td>
                  <td>{t.quantity}</td>
                  <td>{t.price}</td>
                  <td>{t.status}</td>
                  <td>{new Date(t.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      {/* TODO: Add create-trade form, close action, validation, loading/error states. */}
    </main>
  );
}
