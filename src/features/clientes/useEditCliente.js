import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEditCliente } from "../../services/apiClientes";
import { toast } from "react-hot-toast";

export function useEditCliente() {
  const queryClient = useQueryClient();

  const { mutate: editCliente, isLoading: isEditing } = useMutation({
    mutationFn: ({ newClienteData, id }) =>
      createEditCliente(newClienteData, id),
    onSuccess: () => {
      toast.success("Clientes successfully edited");
      queryClient.invalidateQueries({ queryKey: ["clientes"] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isEditing, editCliente };
}
