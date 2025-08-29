import { useQuery } from "@tanstack/react-query";
import { getCategoriesCb } from "../../services/apiCategories";

export function useCategoriesCb() {
  const {
    isLoading,
    data: categories,
    error,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategoriesCb,
  });

  return { isLoading, error, categories };
}
