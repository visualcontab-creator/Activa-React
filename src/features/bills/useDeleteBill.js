import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { deleteBill as deleteBillApi } from "../../services/apiBills";

export function useDeleteBill() {
  const queryClient = useQueryClient();

  const { isLoading: isDeleting, mutate: deleteBill } = useMutation({
    mutationFn: deleteBillApi,
    onSuccess: () => {
      toast.success("Bill successfully deleted");

      queryClient.invalidateQueries({
        queryKey: ["bills"],
      });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isDeleting, deleteBill };
}
