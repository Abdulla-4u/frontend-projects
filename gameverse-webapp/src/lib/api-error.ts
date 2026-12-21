import axios from "axios";

interface RawgErrorResponse {
  detail?: string;
  message?: string;
}

export function getApiErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string {
  if (!axios.isAxiosError<RawgErrorResponse>(error)) {
    return fallback;
  }

  const status = error.response?.status;
  const message = error.response?.data?.detail ?? error.response?.data?.message;

  if (status === 429) {
    return "Too many requests. Please wait a moment and try again.";
  }

  if (status === 401 || status === 403) {
    return "Unable to access game data. Please check the API configuration.";
  }

  if (status && status >= 500) {
    return "The game service is temporarily unavailable. Please try again later.";
  }

  if (message) return message;

  if (!error.response) {
    return "Unable to connect. Check your internet connection.";
  }

  return fallback;
}
