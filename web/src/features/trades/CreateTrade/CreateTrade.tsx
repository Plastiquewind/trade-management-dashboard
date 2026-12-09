import { useState } from "react";
import { Modal } from "../../../components";
import { CreateTradeForm } from "../CreateTradeForm";

/** "New trade" button that opens the create-trade form in a modal dialog. */
export function CreateTrade() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        New trade
      </button>
      <Modal open={open} title="New trade" onClose={close}>
        {/* Mounted only while open, so every opening starts with an empty form. */}
        {open && <CreateTradeForm onCreated={close} onCancel={close} />}
      </Modal>
    </>
  );
}
