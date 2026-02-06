// File: components/category/ProductCard.tsx
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import StarRating from "@/components/shared/StarRating";
import type { Product } from "@/lib/mockData";

interface ProductCardProps extends Product {}

export default function ProductCard({
  id,
  name,
  price,
  image,
  rating,
  reviewCount,
  badge,
}: ProductCardProps) {
  return (
    <div className="group relative flex flex-col rounded-lg border border-border bg-card transition-shadow hover:shadow-lg">
      {badge && (
        <Badge className="absolute left-3 top-3 z-10 bg-accent text-accent-foreground">
          {badge}
        </Badge>
      )}
      <Link
        href={`/product/${id}`}
        className="relative block aspect-square overflow-hidden rounded-t-lg"
      >
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 hidden items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 lg:flex">
          <Button variant="secondary" size="sm">
            Quick View
          </Button>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <Link href={`/product/${id}`}>
          <h3 className="mb-2 font-semibold hover:text-primary">{name}</h3>
        </Link>
        <div className="mb-3 flex items-center gap-2">
          <StarRating rating={rating} size="sm" showValue />
          <span className="text-sm text-muted-foreground">({reviewCount})</span>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2">
          <span className="text-xl font-bold">${price.toFixed(2)}</span>
          <Button size="sm" className="bg-primary hover:bg-primary/90">
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
