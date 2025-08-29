import { useQuery } from "@tanstack/react-query";
import { getClientes } from "../../services/apiClientes";

export function useClientes() {
  const {
    isLoading,
    data: clientes,
    error,
  } = useQuery({
    queryKey: ["clientes"],
    queryFn: getClientes,
  });

  return { isLoading, error, clientes };
}
