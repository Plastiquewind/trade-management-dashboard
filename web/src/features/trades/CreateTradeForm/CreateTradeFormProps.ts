/** Props of {@link CreateTradeForm}. */
export type CreateTradeFormProps = {
  /** Called after the API has created the trade and the trade list has been refreshed. */
  onCreated: () => void;
  /** Called when the user cancels the form. */
  onCancel: () => void;
};
