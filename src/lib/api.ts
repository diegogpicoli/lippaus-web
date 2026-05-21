const API_URL = process.env.API_URL ?? "http://localhost:3000";

type ApiRequestInit = RequestInit & { token?: string };

export async function apiFetch(
  path: string,
  init: ApiRequestInit = {},
): Promise<Response> {
  const { token, headers, ...rest } = init;

  return fetch(`${API_URL}${path}`, {
    cache: "no-store",
    ...rest,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });
}
