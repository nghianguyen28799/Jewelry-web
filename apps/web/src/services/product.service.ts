import { api } from "@/lib/axios";
import type { ProductResponse } from "@/types/product";

export const getProducts = async ({ page, search }: { page: number; search: string }): Promise<ProductResponse> => {
  const res = await api.get<ProductResponse>("/products", {
    params: {
      page,
      limit: 8,
      search,
    },
  });

  return res.data;
};
