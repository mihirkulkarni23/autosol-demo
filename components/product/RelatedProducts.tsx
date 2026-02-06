// File: components/product/RelatedProducts.tsx
import Link from "next/link";
import Image from "next/image";
import { getRelatedProducts } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import StarRating from "@/components/shared/StarRating";

interface RelatedProductsProps {
  currentProductId: string;
  className?: string;
}

export default function RelatedProducts({
  currentProductId,
  className,
}: RelatedProductsProps) {
  const related = getRelatedProducts(currentProductId, 4);

  return (
    <section className={className}>
      <h2 className="mb-6 font-serif text-2xl font-bold">You May Also Like</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((product) => (
          <div
            key={product.id}
            className="flex flex-col rounded-lg border border-border bg-card overflow-hidden"
          >
            <Link
              href={`/product/${product.id}`}
              className="relative block aspect-square overflow-hidden"
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover hover:scale-105 transition-transform"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            </Link>
            <div className="flex flex-1 flex-col p-4">
              <Link href={`/product/${product.id}`}>
                <h3 className="font-semibold hover:text-primary">{product.name}</h3>
              </Link>
              <div className="my-2 flex items-center gap-2">
                <StarRating rating={product.rating} size="sm" showValue />
                <span className="text-sm text-muted-foreground">
                  ({product.reviewCount})
                </span>
              </div>
              <p className="mb-3 text-lg font-bold">
                ${product.price.toFixed(2)}
              </p>
              <Button size="sm" className="mt-auto bg-primary hover:bg-primary/90">
                Add to Cart
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
