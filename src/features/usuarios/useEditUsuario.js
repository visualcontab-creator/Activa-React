import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEditUsuario } from "../../services/apiUsuarios";
import { toast } from "react-hot-toast";

export function useEditUsuario() {
  const queryClient = useQueryClient();

  const { mutate: editUsuario, isLoading: isEditing } = useMutation({
    mutationFn: ({ newUsuarioData, id }) => createEditUsuario(newUsuarioData, id),
    onSuccess: () => {
      toast.success("Usuario successfully edited");
      queryClient.invalidateQueries({ queryKey: ["usuarios"] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isEditing, editUsuario };
}
