import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { authService } from "../services/auth.service";

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return () => {
    authService.logout();
    queryClient.clear();
    router.replace("/login");
  };
}
