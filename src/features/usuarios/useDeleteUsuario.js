import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { deleteUsuario as deleteUsuarioApi } from "../../services/apiUsuarios";

export function useDeleteUsuario() {
  const queryClient = useQueryClient();

  const { isLoading: isDeleting, mutate: deleteUsuario } = useMutation({
    mutationFn: deleteUsuarioApi,
    onSuccess: () => {
      toast.success("Usuario successfully deleted");

      queryClient.invalidateQueries({
        queryKey: ["usuarios"],
      });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isDeleting, deleteUsuario };
}
