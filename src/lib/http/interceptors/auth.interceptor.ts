import { httpClient } from "../http-client";
import { getToken } from "../token-storage";

export function setupAuthInterceptor(): void {
  httpClient.interceptors.request.use((config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
}
