import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getProgramas } from "../../services/apiProgramas";
import { useUser } from "../authentication/useUser";

export function useProgramas() {
  const queryClient = useQueryClient();


  const { user } = useUser();
  const { rol } = user.user_metadata;

  //SelectBuscar

  const filter =
      rol === "administrador"
      ? null
      : { field: "acceso", value: 'privado' };


  queryClient.prefetchQuery({
    queryKey: ["programas", filter ],
    queryFn: () => getProgramas({  filter }),
  });
  const {
    isLoading,
    data: { data: programas } = {},
    error,
  } = useQuery({
    queryKey: ["programas", filter],
    queryFn: () => getProgramas({  filter }),
  });
  return { isLoading, error, programas };
}
