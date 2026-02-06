// File: components/product/ProductTabs.tsx
"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Product } from "@/lib/mockData";

interface ProductTabsProps {
  product: Product;
  className?: string;
}

export default function ProductTabs({ product, className }: ProductTabsProps) {
  return (
    <Tabs defaultValue="description" className={className}>
      <TabsList className="w-full justify-start">
        <TabsTrigger value="description">Description</TabsTrigger>
        <TabsTrigger value="how-to-use">How to Use</TabsTrigger>
        <TabsTrigger value="reviews">Reviews</TabsTrigger>
      </TabsList>
      <TabsContent value="description" className="mt-4">
        <p className="mb-4 text-muted-foreground">{product.description}</p>
        <h4 className="mb-2 font-semibold">Features & Benefits</h4>
        <ul className="list-inside list-disc space-y-1 text-muted-foreground">
          {product.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </TabsContent>
      <TabsContent value="how-to-use" className="mt-4">
        <h4 className="mb-2 font-semibold">Instructions</h4>
        <ol className="list-inside list-decimal space-y-2 text-muted-foreground">
          {product.howToUse.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </TabsContent>
      <TabsContent value="reviews" className="mt-4">
        <p className="text-muted-foreground">
          <a href="#reviews" className="text-primary hover:underline">
            See customer reviews below
          </a>
        </p>
      </TabsContent>
    </Tabs>
  );
}
