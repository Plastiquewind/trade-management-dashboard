import { ErrorMessage } from "../ErrorMessage";
import { Modal } from "../Modal";
import type { ConfirmDialogProps } from "./ConfirmDialogProps";

/** Modal dialog that asks the user to confirm an action and shows its progress and error. */
export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  busyLabel,
  busy,
  error,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Modal open={open} title={title} onClose={busy ? () => {} : onCancel}>
      <p>{message}</p>
      {error !== undefined && <ErrorMessage message={error} />}
      <div className="form-actions">
        <button type="button" className="secondary" onClick={onCancel} disabled={busy}>
          Cancel
        </button>
        <button type="button" onClick={onConfirm} disabled={busy}>
          {busy ? busyLabel : confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
