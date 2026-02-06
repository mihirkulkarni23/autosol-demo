// File: components/category/FilterSidebar.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import StarRating from "@/components/shared/StarRating";

const categories = [
  "Metal Polish",
  "Chrome Polish",
  "Aluminum Polish",
  "Paint Care",
  "Accessories",
];

export default function FilterSidebar() {
  const [maxPrice, setMaxPrice] = useState(100);
  const [inStockOnly, setInStockOnly] = useState(false);

  return (
    <aside className="w-full shrink-0 lg:w-64">
      <div className="space-y-6 rounded-lg border border-border bg-card p-4">
        <h3 className="font-semibold">Category</h3>
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li key={cat}>
              <label className="flex cursor-pointer items-center gap-2 text-sm">
                <input type="radio" name="category" value={cat} className="rounded" />
                {cat}
              </label>
            </li>
          ))}
        </ul>

        <Separator />

        <div>
          <h3 className="mb-3 font-semibold">Price</h3>
          <Slider
            value={[maxPrice]}
            onValueChange={(v) => setMaxPrice(v[0] ?? 100)}
            max={100}
            step={5}
            className="mb-2"
          />
          <p className="text-sm text-muted-foreground">Up to ${maxPrice}</p>
        </div>

        <Separator />

        <div>
          <h3 className="mb-3 font-semibold">Rating</h3>
          <ul className="space-y-2">
            {[5, 4, 3].map((stars) => (
              <li key={stars}>
                <label className="flex cursor-pointer items-center gap-2 text-sm">
                  <input type="radio" name="rating" value={stars} className="rounded" />
                  <StarRating rating={stars} size="sm" />
                  <span className="text-muted-foreground">& Up</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        <Separator />

        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="rounded"
          />
          In Stock Only
        </label>

        <Button variant="outline" className="w-full">
          Clear All Filters
        </Button>
      </div>
    </aside>
  );
}
