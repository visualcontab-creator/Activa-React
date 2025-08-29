import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getacturas } from "../../services/apiFacturas";
import { useSearchParams } from "react-router-dom";
import { PAGE_SIZE } from "../../utils/constants";

export function useFacturas() {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();

  // FILTER
  
  const filterValue = searchParams.get("operador");
  const filter =
    !filterValue || filterValue === "all"
      ? null
      : { field: "operador", value: filterValue };
  // { field: "totalPrice", value: 5000, method: "gte" };

  // SORT
  const sortByRaw = searchParams.get("sortBy") || "name-desc";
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
    queryKey: ["facturas", filter, sortBy, page],
    queryFn: () => getFacturas({ filter, sortBy, page }),
  });

  // PRE-FETCHING
  const pageCount = Math.ceil(count / PAGE_SIZE);

  if (page < pageCount)
    queryClient.prefetchQuery({
      queryKey: ["facturas", filter, sortBy, page + 1],
      queryFn: () => getFacturas({ filter, sortBy, page: page + 1 }),
    });

  if (page > 1)
    queryClient.prefetchQuery({
      queryKey: ["facturas", filter, sortBy, page - 1],
      queryFn: () => getFacturas({ filter, sortBy, page: page - 1 }),
    });

  return { isLoading, error, facturas, count };
}
