import type { Product } from "@/types";
import { ProductCard } from "@/components/ProductCard";

interface ProductGridProps {
  products: Product[];
  catalogId: string;
  onDelete: (product: Product) => void;
  onToggle: (product: Product, active: boolean) => void;
}

export function ProductGrid({
  products,
  catalogId,
  onDelete,
  onToggle,
}: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          catalogId={catalogId}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}
