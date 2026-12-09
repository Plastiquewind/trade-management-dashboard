import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { getListTradesQueryKey, TradeStatus, useCloseTrade } from "../../../api";
import { ConfirmDialog } from "../../../components";
import type { CloseTradeProps } from "./CloseTradeProps";

/**
 * "Close" button for one trade: asks for confirmation, closes the trade and refreshes the trade list.
 * The button shows only while the trade is open; the dialog stays mounted so a refreshed list that shows the
 * trade closed does not hide an error the dialog is showing.
 */
export function CloseTrade({ trade }: CloseTradeProps) {
  const [confirming, setConfirming] = useState(false);
  const queryClient = useQueryClient();
  const closeTrade = useCloseTrade({
    mutation: {
      onSuccess: () => setConfirming(false),
      // A failed close (e.g. already closed elsewhere) also means the list may be out of date.
      onSettled: () => queryClient.invalidateQueries({ queryKey: getListTradesQueryKey() }),
    },
  });

  function cancel() {
    setConfirming(false);
    closeTrade.reset();
  }

  return (
    <>
      {trade.status === TradeStatus.Open && (
        <button type="button" onClick={() => setConfirming(true)}>
          Close
        </button>
      )}
      <ConfirmDialog
        open={confirming}
        title="Close trade"
        message={`Close the ${trade.side} ${trade.quantity} ${trade.symbol} trade at ${trade.price}?`}
        confirmLabel="Close trade"
        busyLabel="Closing…"
        busy={closeTrade.isPending}
        error={closeTrade.error?.message}
        onConfirm={() => closeTrade.mutate({ id: trade.id })}
        onCancel={cancel}
      />
    </>
  );
}
