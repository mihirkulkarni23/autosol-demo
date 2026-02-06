// File: components/home/ProductGrid.tsx
import Link from "next/link";
import Image from "next/image";
import { getFeaturedProducts } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StarRating from "@/components/shared/StarRating";

export default function ProductGrid() {
  const products = getFeaturedProducts();

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto max-w-6xl px-4">
        <h2 className="mb-10 font-serif text-3xl font-bold lg:text-4xl">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative rounded-lg border border-border bg-card transition-shadow hover:shadow-lg"
            >
              {product.badge && (
                <Badge className="absolute left-3 top-3 z-10 bg-accent text-accent-foreground">
                  {product.badge}
                </Badge>
              )}
              <Link
                href={`/product/${product.id}`}
                className="block relative aspect-square overflow-hidden rounded-t-lg"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 lg:flex">
                  <Button variant="secondary" size="sm" className="pointer-events-none">
                    Quick Add
                  </Button>
                </div>
              </Link>
              <div className="p-4">
                <Link href={`/product/${product.id}`}>
                  <h3 className="mb-2 font-semibold hover:text-primary">
                    {product.name}
                  </h3>
                </Link>
                <div className="mb-3 flex items-center gap-2">
                  <StarRating rating={product.rating} size="sm" showValue />
                  <span className="text-sm text-muted-foreground">
                    ({product.reviewCount} reviews)
                  </span>
                </div>
                <p className="mb-3 text-lg font-bold">
                  ${product.price.toFixed(2)}
                </p>
                <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                  Add to Cart
                </Button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/category/all-products">View All Products</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
