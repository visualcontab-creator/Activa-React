import { useQuery } from "@tanstack/react-query";
import { getUsuarios } from "../../services/apiUsuarios";

export function useUsuarios() {
  const {
    isLoading,
    data: usuarios,
    error,
  } = useQuery({
    queryKey: ["usuarios"],
    queryFn: getUsuarios,
  });

  return { isLoading, error, usuarios };
}
