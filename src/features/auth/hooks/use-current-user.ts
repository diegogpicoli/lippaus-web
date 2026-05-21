import { useQuery } from "@tanstack/react-query";

import { authService } from "../services/auth.service";

export function useCurrentUser() {
  const query = useQuery({
    queryKey: ["auth", "me"],
    queryFn: () => authService.me(),
    retry: false,
  });

  return {
    user: query.data ?? null,
    isLoading: query.isLoading,
    isAuthenticated: query.data != null,
  };
}
