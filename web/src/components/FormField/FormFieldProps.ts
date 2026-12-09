import type { ReactNode } from "react";
import type { FormFieldControlProps } from "./FormFieldControlProps";

/** Props of {@link FormField}. */
export type FormFieldProps = {
  /** Visible label; also the control's accessible name. */
  label: string;
  /** Error shown under the field; undefined when the field is valid. */
  error: string | undefined;
  /** Renders the control, spreading the given attributes onto it. */
  children: (control: FormFieldControlProps) => ReactNode;
};
