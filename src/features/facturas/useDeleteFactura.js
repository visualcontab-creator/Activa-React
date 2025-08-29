import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { deleteFactura as deleteFacturaApi } from "../../services/apiFacturas";

export function useDeleteFactura() {
  const queryClient = useQueryClient();

  const { isLoading: isDeleting, mutate: deleteFactura } = useMutation({
    mutationFn: deleteFacturaApi,
    onSuccess: () => {
      toast.success("Factura successfully deleted");

      queryClient.invalidateQueries({
        queryKey: ["facturas"],
      });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isDeleting, deleteFactura };
}
