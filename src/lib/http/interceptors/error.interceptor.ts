import type { AxiosError } from "axios";

import { httpClient } from "../http-client";
import { clearToken } from "../token-storage";

export function setupErrorInterceptor(): void {
  httpClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      const status = error.response?.status;
      const url = error.config?.url ?? "";

      if (status === 401 && !url.includes("/auth/login")) {
        clearToken();
        if (typeof window !== "undefined") {
          window.location.assign("/login");
        }
      }
      return Promise.reject(error);
    },
  );
}
