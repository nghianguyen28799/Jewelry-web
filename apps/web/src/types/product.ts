export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  images: string[];
  category?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductMeta {
  total: number;
  page: number;
  lastPage: number;
}

export interface ProductResponse {
  data: Product[];
  meta: ProductMeta;
}
