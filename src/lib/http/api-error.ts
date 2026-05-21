import axios from "axios";

export interface ApiError {
  status: number;
  message: string;
  errors?: Record<string, string[]>;
}

interface ApiErrorPayload {
  message?: string | string[];
  error?: string;
  errors?: Record<string, string[]>;
}

export function toApiError(err: unknown): ApiError {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as ApiErrorPayload | undefined;
    const message = Array.isArray(data?.message)
      ? data.message.join(", ")
      : (data?.message ?? data?.error ?? err.message);
    return {
      status: err.response?.status ?? 0,
      message,
      errors: data?.errors,
    };
  }
  return {
    status: 0,
    message: err instanceof Error ? err.message : "Erro desconhecido",
  };
}
