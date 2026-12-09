import type { TradeRowProps } from "./TradeRowProps";

/** One trade as a table row. */
export function TradeRow({ trade }: TradeRowProps) {
  return (
    <tr>
      <td>{trade.symbol}</td>
      <td>{trade.side}</td>
      <td>{trade.quantity}</td>
      <td>{trade.price}</td>
      <td>{trade.status}</td>
      <td>{new Date(trade.createdAt).toLocaleString()}</td>
    </tr>
  );
}
