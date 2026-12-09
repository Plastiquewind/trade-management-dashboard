import type { TradeResponse } from "../../../api";

/** Props of {@link TradeTable}. */
export type TradeTableProps = {
  /** Trades shown, in this order. */
  trades: readonly TradeResponse[];
};
