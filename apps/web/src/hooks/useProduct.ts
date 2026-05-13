import { getProducts } from "@/services/product.service";
import { useQuery, keepPreviousData } from "@tanstack/react-query";

export const useProducts = (page: number, search: string) => {
  return useQuery({
    queryKey: ["products", page, search],
    queryFn: () => getProducts({ page, search }),
    placeholderData: keepPreviousData,
  });
};
