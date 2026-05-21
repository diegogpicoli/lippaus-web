import type { AxiosError } from "axios";

import { httpClient } from "../http-client";
import { clearToken } from "../token-storage";

export function setupErrorInterceptor(): void {
  httpClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      if (error.response?.status === 401) {
        clearToken();
      }
      return Promise.reject(error);
    },
  );
}
