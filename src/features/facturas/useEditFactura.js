import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEditFactura } from "../../services/apiFacturas";
import { toast } from "react-hot-toast";

export function useEditFactura() {
  const queryClient = useQueryClient();

  const { mutate: editFactura, isLoading: isEditing } = useMutation({
    mutationFn: ({ newFacturaData, id }) => createEditFactura(newFacturaData, id),
    onSuccess: () => {
      toast.success("Usuario successfully edited");
      queryClient.invalidateQueries({ queryKey: ["facturas"] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isEditing, editFactura };
}
