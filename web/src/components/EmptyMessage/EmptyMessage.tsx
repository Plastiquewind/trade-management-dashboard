import type { EmptyMessageProps } from "./EmptyMessageProps";

/** Message shown in place of a list that has no items. */
export function EmptyMessage({ message }: EmptyMessageProps) {
  return (
    <p className="muted">
      {message}
    </p>
  );
}
