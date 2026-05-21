import { httpClient } from "@/lib/http/http-client";
import { clearToken, setToken } from "@/lib/http/token-storage";

import type { LoginInput } from "../schemas/login.schema";
import type { RegisterInput } from "../schemas/register.schema";

interface AccessTokenResponse {
  access_token: string;
}

export interface CurrentUser {
  sub: string;
  email: string;
}

export const authService = {
  async login(input: LoginInput): Promise<void> {
    const { data } = await httpClient.post<AccessTokenResponse>(
      "/auth/login",
      input,
    );
    setToken(data.access_token);
  },

  async register(input: RegisterInput): Promise<void> {
    const { name, email, password } = input;
    const { data } = await httpClient.post<AccessTokenResponse>(
      "/auth/register",
      { email, password, ...(name ? { name } : {}) },
    );
    setToken(data.access_token);
  },

  async me(): Promise<CurrentUser> {
    const { data } = await httpClient.get<CurrentUser>("/auth/me");
    return data;
  },

  logout(): void {
    clearToken();
  },
};
