import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getBills } from "../../services/apiBills";
import { useUser } from "../authentication/useUser";
import { useSearchParams } from "react-router-dom";
import { PAGE_SIZE } from "../../utils/constants";

export function useBills() {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();

  const { user } = useUser();
  const id = user.id;
  const { rol } = user.user_metadata;

  //SelectBuscar

  const filter2 =
      rol === "administrador"
      ? null
      : { field: "id_operador", value: id };


  // FILTER
  
  const filterValue = searchParams.get("selectBuscar");
  const filter =
    !filterValue || filterValue === "all"
      ? null
      : { field: "user_id", value: filterValue };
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
    queryFn: () => getBills({ filter2, filter, sortBy, page }),
  });

  // PRE-FETCHING
  const pageCount = Math.ceil(count / PAGE_SIZE);

  if (page < pageCount)
    queryClient.prefetchQuery({
      queryKey: ["bills", filter, sortBy, page + 1],
      queryFn: () => getBills({ filter2, filter, sortBy, page: page + 1 }),
    });

  if (page > 1)
    queryClient.prefetchQuery({
      queryKey: ["bills", filter, sortBy, page - 1],
      queryFn: () => getBills({ filter2, filter, sortBy, page: page - 1 }),
    });

  return { isLoading, error, bills, count };
}
