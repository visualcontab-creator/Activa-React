import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getBill } from "../../services/apiBills";

export function useBill() {
  const { billId } = useParams();

  const {
    isLoading,
    data: bill,
    error,
  } = useQuery({
    queryKey: ["bill", billId],
    queryFn: () => getBill(billId),
    retry: false,
  });

  return { isLoading, error, bill };
}
