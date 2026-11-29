import { ApiError } from "../classes/ApiError";

export function handleError(error: unknown, fallbackMessage: string) {
  if (error instanceof ApiError) {
    return {
      success: false as const,
      statusCode: error.statusCode,
      message: error.message,
      errors: error.errors,
    };
  }

  console.error(fallbackMessage, error);

  return {
    success: false as const,
    statusCode: 500,
    message: fallbackMessage,
    errors: [],
  };
}
