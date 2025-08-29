import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { createEditUsuario } from "../../services/apiUsuarios";

export function useCreateUsuario() {
  const queryClient = useQueryClient();

  const { mutate: createUsuario, isLoading: isCreating } = useMutation({
    mutationFn: createEditUsuario,
    onSuccess: () => {
      toast.success("New usuario successfully created");
      queryClient.invalidateQueries({ queryKey: ["usuarios"] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isCreating, createUsuario };
}
