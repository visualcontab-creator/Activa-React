import { useQuery } from "@tanstack/react-query";
import { getClientesCB } from "../../services/apiClientes";

export function useClientesCb() {
  const {
    isLoading,
    data: clientes,
    error,
  } = useQuery({
    queryKey: ["clientes"],
    queryFn: getClientesCB,
  });

  return { isLoading, error, clientes };
}
