import { TradeList } from "./features/trades";

/** Dashboard page. */
export default function App() {
  return (
    <main>
      <h1>Trade Management</h1>
      <p>Build a small, production-minded trading dashboard.</p>
      <TradeList />
      {/* TODO: Add create-trade form, close action, validation, loading/error states. */}
    </main>
  );
}
