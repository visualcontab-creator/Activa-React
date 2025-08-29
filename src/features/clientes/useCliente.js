import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getCliente } from "../../services/apiCliente";

import { useSearchParams } from "react-router-dom";
import { PAGE_SIZE } from "../../utils/constants";

export function useClientes() {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();

    // FILTER
    
    const filterValue = searchParams.get("id_usuario") ;
    const filter = filterValue    
    
  // SORT
  const sortByRaw = searchParams.get("sortBy") || "name-asc";
  const [field, direction] = sortByRaw.split("-");
  const sortBy = { field, direction };

  // PAGINATION
  const page = !searchParams.get("page") ? 1 : Number(searchParams.get("page"));

  // QUERY
  const {
    isLoading,
    data: { data: clientes, count } = {},
    error,
  } = useQuery({
    queryKey: ["clientes", filter, sortBy, page],
    queryFn: () => getCliente({ filter, sortBy, page }),
  });

  // PRE-FETCHING
  const pageCount = Math.ceil(count / PAGE_SIZE);

  if (page < pageCount)
    queryClient.prefetchQuery({
      queryKey: ["clientes", filter, sortBy, page + 1],
      queryFn: () => getCliente({ filter, sortBy, page: page + 1 }),
    });

  if (page > 1)
    queryClient.prefetchQuery({
      queryKey: ["clientes", filter, sortBy, page - 1],
      queryFn: () => getCliente({ filter, sortBy, page: page - 1 }),
    });

  return { isLoading, error, clientes,  count };
}
