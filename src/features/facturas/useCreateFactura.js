import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { createEditFactura } from "../../services/apiFacturas";

export function useCreateFactura() {
  const queryClient = useQueryClient();

  const { mutate: createFactura, isLoading: isCreating } = useMutation({
    mutationFn: createEditFactura,
    onSuccess: () => {
      toast.success("New usuario successfully created");
      queryClient.invalidateQueries({ queryKey: ["facturas"] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isCreating, createFactura };
}
