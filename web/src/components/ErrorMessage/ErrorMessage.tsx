import type { ErrorMessageProps } from "./ErrorMessageProps";

/** Error message; announced to screen readers as an alert. */
export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <p role="alert" className="error">
      {message}
    </p>
  );
}
