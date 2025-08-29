import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getFacturas } from "../../services/apiFacturas";

import { useSearchParams } from "react-router-dom";
import { PAGE_SIZE } from "../../utils/constants";
import { useUser } from "../authentication/useUser"


export function useFacturas() {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const { user } = useUser();
  
  const id = user.id;
  const { rol } = user.user_metadata;


  // FILTERS
  const filters = [
    {
      field: "user_id",
      value: searchParams.get("selectBuscar"),
      method: "eq",
    },
    {
      field: "status",
      value: searchParams.get("status"),
      method: "eq",
    },
    {
      field: "id_operador",
      value: rol === "administrador" ? "all" : id,
      method: "eq",
    },
  ];

  
  // SORT
  const sortByRaw = searchParams.get("sortBy") || "nombre_cliente-desc";
  const [field, direction] = sortByRaw.split("-");
  const sortBy = { field, direction };

  // PAGINATION
  const page = !searchParams.get("page") ? 1 : Number(searchParams.get("page"));

  // QUERY
  const {
    isLoading,
    data: { data: facturas, count } = {},
    error,
  } = useQuery({
    queryKey: ["facturas", filters, sortBy, page],
    queryFn: () => getFacturas({ filters, sortBy, page }),
  });

  // PRE-FETCHING
  const pageCount = Math.ceil(count / PAGE_SIZE);

  if (page < pageCount)
    queryClient.prefetchQuery({
      queryKey: ["facturas", filters, sortBy, page + 1],
      queryFn: () => getFacturas({ filters, sortBy, page: page + 1 }),
    });

  if (page > 1)
    queryClient.prefetchQuery({
      queryKey: ["facturas", filters, sortBy, page - 1],
      queryFn: () => getFacturas({ filters, sortBy, page: page - 1 }),
    });

  return { isLoading, error, facturas, count };
}
