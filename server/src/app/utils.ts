import { ZodError } from "zod";

export function formatZodError(error: ZodError) {
  return error.issues.map(err => ({
    message: err.message,
    code: err.code,
  }));
}