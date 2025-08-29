import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEditBill } from "../../services/apiBills";
import { toast } from "react-hot-toast";

export function useEditBill() {
  const queryClient = useQueryClient();

  const { mutate: editBill, isLoading: isEditing } = useMutation({
    mutationFn: ({ newBillData, id }) => createEditBill(newBillData, id),
    onSuccess: () => {
      toast.success("Usuario successfully edited");
      queryClient.invalidateQueries({ queryKey: ["bills"] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isEditing, editBill };
}
