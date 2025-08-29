import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { createEditBill } from "../../services/apiBills";

export function useCreateBill() {
  const queryClient = useQueryClient();

  const { mutate: createBill, isLoading: isCreating } = useMutation({
    mutationFn: createEditBill,
    onSuccess: () => {
      toast.success("New usuario successfully created");
      queryClient.invalidateQueries({ queryKey: ["bills"] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isCreating, createBill };
}
