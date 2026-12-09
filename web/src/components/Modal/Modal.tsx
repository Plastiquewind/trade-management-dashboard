import { useEffect, useId, useRef, type SyntheticEvent } from "react";
import type { ModalProps } from "./ModalProps";

/** Modal dialog built on the native `<dialog>` element, shown and hidden through `open`. */
export function Modal({ open, title, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog === null) {
      return;
    }
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Escape would close the dialog by itself; the owner decides instead, so `open` stays the only state.
  function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
    event.preventDefault();
    onClose();
  }

  return (
    <dialog ref={dialogRef} className="modal" aria-labelledby={titleId} onCancel={handleCancel}>
      <h2 id={titleId}>{title}</h2>
      {children}
    </dialog>
  );
}
