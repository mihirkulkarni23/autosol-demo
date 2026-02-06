// File: components/product/ProductInfo.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import StarRating from "@/components/shared/StarRating";
import { Check } from "lucide-react";
import type { Product } from "@/lib/mockData";

interface ProductInfoProps {
  product: Product;
}

const trustSignals = [
  "Free shipping on orders over $75",
  "30-day money-back guarantee",
  "Secure checkout",
  "In stock, ships within 1-2 business days",
];

export default function ProductInfo({ product }: ProductInfoProps) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-bold lg:text-4xl">
          {product.name}
        </h1>
        <a
          href="#reviews"
          className="mt-2 flex items-center gap-2 text-sm hover:underline"
        >
          <StarRating rating={product.rating} size="md" showValue />
          <span className="text-muted-foreground">
            ({product.reviewCount} reviews)
          </span>
        </a>
      </div>

      <p className="text-3xl font-bold">${product.price.toFixed(2)}</p>

      <p className="text-muted-foreground">{product.description}</p>

      {product.sku && (
        <p className="text-sm text-muted-foreground">SKU: {product.sku}</p>
      )}

      <div className="flex items-center gap-4">
        <span className="text-sm font-medium">Quantity:</span>
        <div className="flex items-center rounded-md border border-input">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-9 w-9 rounded-r-none"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          >
            −
          </Button>
          <span className="flex h-9 w-9 items-center justify-center border-x border-input text-sm">
            {quantity}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-9 w-9 rounded-l-none"
            onClick={() => setQuantity((q) => q + 1)}
          >
            +
          </Button>
        </div>
      </div>

      <Button size="lg" className="w-full bg-primary hover:bg-primary/90 sm:w-auto">
        Add to Cart
      </Button>

      <ul className="space-y-2 border-t border-border pt-6">
        {trustSignals.map((text) => (
          <li key={text} className="flex items-center gap-2 text-sm">
            <Check className="h-4 w-4 shrink-0 text-primary" />
            {text}
          </li>
        ))}
      </ul>
    </div>
  );
}
