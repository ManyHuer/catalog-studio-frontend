export interface ProductImage {
  url: string;
  publicId: string;
  order: number;
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  price?: number;
  active: boolean;
  images: ProductImage[];
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductInput {
  name: string;
  description?: string;
  price?: number;
  active?: boolean;
  images: { url: string; publicId: string }[];
}
