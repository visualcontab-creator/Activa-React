import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getFactura } from "../../services/apiFacturas";

export function useFactura() {
  const { facturaId } = useParams();

  const {
    isLoading,
    data: factura,
    error,
  } = useQuery({
    queryKey: ["factura", facturaId],
    queryFn: () => getFactura(facturaId),
    retry: false,
  });

  return { isLoading, error, factura };
}
