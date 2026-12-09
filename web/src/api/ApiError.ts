/** Error response from the API, read from its RFC 7807 problem details body when there is one. */
export class ApiError extends Error {
  /** HTTP status code. */
  readonly status: number;
  /** Stable error code from the problem's `code` extension, e.g. `Trade.AlreadyClosed`. */
  readonly code: string | undefined;
  /** Messages per invalid request field, keyed by JSON field name; empty unless the request was invalid. */
  readonly fieldErrors: Readonly<Record<string, readonly string[]>>;

  /**
   * @param status HTTP status code of the response.
   * @param problem Parsed response body; fields that are missing or of the wrong type are ignored.
   */
  constructor(status: number, problem: unknown) {
    const details = readProblem(problem);
    super(details.detail ?? details.title ?? `Request failed with status ${status}.`);
    this.name = "ApiError";
    this.status = status;
    this.code = details.code;
    this.fieldErrors = details.errors ?? {};
  }
}

// Takes only the fields with the expected types, so any other body yields no details.
function readProblem(problem: unknown): {
  title?: string;
  detail?: string;
  code?: string;
  errors?: Record<string, string[]>;
} {
  if (typeof problem !== "object" || problem === null) {
    return {};
  }

  const { title, detail, code, errors } = problem as Record<string, unknown>;
  return {
    title: typeof title === "string" ? title : undefined,
    detail: typeof detail === "string" ? detail : undefined,
    code: typeof code === "string" ? code : undefined,
    errors: isFieldErrors(errors) ? errors : undefined,
  };
}

function isFieldErrors(value: unknown): value is Record<string, string[]> {
  return (
    typeof value === "object" &&
    value !== null &&
    Object.values(value).every(
      (messages) => Array.isArray(messages) && messages.every((message) => typeof message === "string"),
    )
  );
}
