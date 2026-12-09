/** Props of {@link FieldError}. */
export type FieldErrorProps = {
  /** Element id, referenced by the field's `aria-describedby`. */
  id: string;
  /** Error text; nothing is rendered when it is undefined. */
  message: string | undefined;
};
