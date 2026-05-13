import { prisma } from "@/lib/prisma";

interface GetProductsParams {
  skip: number;
  limit: number;
  search?: string;
  category?: string;
}

export const getProductsService = async ({ skip, limit, search, category }: GetProductsParams) => {
  const where = {
    ...(search && {
      name: { contains: search, mode: "insensitive" as const },
    }),
    ...(category && { category }),
  };

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
    }),
    prisma.product.count({ where }),
  ]);

  return { products, total };
};
