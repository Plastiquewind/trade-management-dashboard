/** Props of {@link ConfirmDialog}. */
export type ConfirmDialogProps = {
  /** Whether the dialog is shown. */
  open: boolean;
  /** Heading of the dialog; also its accessible name. */
  title: string;
  /** Question shown to the user. */
  message: string;
  /** Text of the confirm button. */
  confirmLabel: string;
  /** Text of the confirm button while busy. */
  busyLabel: string;
  /** Whether the confirmed action is running; disables the buttons and Escape. */
  busy: boolean;
  /** Error from the confirmed action; undefined when there is none. */
  error: string | undefined;
  /** Called when the user confirms. */
  onConfirm: () => void;
  /** Called when the user cancels, with the button or Escape. */
  onCancel: () => void;
};
