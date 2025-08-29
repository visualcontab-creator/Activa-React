import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getUsuario } from "../../services/apiUsuarios";

export function useUsuario() {
  const { usuarioId } = useParams();

  const {
    isLoading,
    data: usuario,
    error,
  } = useQuery({
    queryKey: ["usuario", usuarioId],
    queryFn: () => getUsuario(usuarioId),
    retry: false,
  });

  return { isLoading, error, usuario };
}
