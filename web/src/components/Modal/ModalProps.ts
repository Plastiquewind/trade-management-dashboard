import type { ReactNode } from "react";

/** Props of {@link Modal}. */
export type ModalProps = {
  /** Whether the dialog is shown. */
  open: boolean;
  /** Heading of the dialog; also its accessible name. */
  title: string;
  /** Called when the user asks to close the dialog (Escape); the owner sets `open` to false. */
  onClose: () => void;
  /** Dialog content. */
  children: ReactNode;
};
