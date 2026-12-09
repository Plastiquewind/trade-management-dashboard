import { ApiError } from "./ApiError";

/**
 * Fetch used by the generated API client. Returns the parsed JSON body, or `undefined` when there is none;
 * throws {@link ApiError} for non-success responses.
 */
export async function customFetch<T>(url: string, options: RequestInit): Promise<T> {
  const response = await fetch(url, options);
  const body = await readJson(response);
  if (!response.ok) {
    throw new ApiError(response.status, body);
  }

  return body as T;
}

async function readJson(response: Response): Promise<unknown> {
  const contentType = response.headers.get("Content-Type") ?? "";
  return /[/+]json\b/.test(contentType) ? response.json() : undefined;
}

// Orval takes the hooks error type only from a declaration in the mutator file, so it lives here.
/** Error type of the generated hooks: every non-success response is thrown as an {@link ApiError}. */
export type ErrorType<_Problem> = ApiError;
