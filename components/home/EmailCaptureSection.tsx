// File: components/home/EmailCaptureSection.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function EmailCaptureSection() {
  const [email, setEmail] = useState("");

  return (
    <section className="bg-accent/20 py-16 lg:py-20">
      <div className="container mx-auto max-w-2xl px-4 text-center">
        <h2 className="mb-2 font-serif text-3xl font-bold lg:text-4xl">
          Get 10% Off Your First Order
        </h2>
        <p className="mb-8 text-muted-foreground">
          Plus exclusive tips and new product updates.
        </p>
        <form
          className="flex flex-col gap-3 sm:flex-row sm:justify-center"
          onSubmit={(e) => e.preventDefault()}
        >
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="min-w-0 flex-1 bg-background sm:max-w-sm"
          />
          <Button type="submit" size="lg" className="bg-primary hover:bg-primary/90">
            Get My Discount
          </Button>
        </form>
        <p className="mt-4 text-xs text-muted-foreground">
          We respect your privacy. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
