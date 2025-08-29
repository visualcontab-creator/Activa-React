import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getBills } from "../../services/apiBills";
import { useSearchParams } from "react-router-dom";
import { PAGE_SIZE } from "../../utils/constants";

export function useBills() {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();

  
  const id_usuario = user.rol;
console.log(id_usuario);
  
  // FILTER
  
  const filterValue = searchParams.get("id_cliente");
  const filter =
    !filterValue || filterValue === "all"
      ? null
      : { field: "id_cliente", value: filterValue };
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
    data: { data: bills, count } = {},
    error,
  } = useQuery({
    queryKey: ["bills", filter, sortBy, page],
    queryFn: () => getBills({ filter, sortBy, page }),
  });

  // PRE-FETCHING
  const pageCount = Math.ceil(count / PAGE_SIZE);

  if (page < pageCount)
    queryClient.prefetchQuery({
      queryKey: ["bills", filter, sortBy, page + 1],
      queryFn: () => getBills({ filter, sortBy, page: page + 1 }),
    });

  if (page > 1)
    queryClient.prefetchQuery({
      queryKey: ["bills", filter, sortBy, page - 1],
      queryFn: () => getBills({ filter, sortBy, page: page - 1 }),
    });

  return { isLoading, error, bills, count };
}
