import type { FieldError } from "@/lib/validate";

/** An error that is safe to show to the caller: `message` and `details` go into the JSON response as they are. */
export class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly details?: FieldError[],
  ) {
    super(message);
    this.name = "HttpError";
  }
}

export const badRequest = (message: string, details?: FieldError[]) => new HttpError(400, message, details);
export const unauthorized = (message = "Sign in required.") => new HttpError(401, message);
export const forbidden = (message = "You do not have permission to do this.") => new HttpError(403, message);
export const notFound = (message = "Not found.") => new HttpError(404, message);
export const conflict = (message: string) => new HttpError(409, message);
export const tooLarge = (message = "The request is too large.") => new HttpError(413, message);
export const tooMany = (message = "Too many attempts. Try again in a few minutes.") => new HttpError(429, message);
