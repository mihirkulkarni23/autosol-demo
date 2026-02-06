// File: components/layout/NewsletterForm.tsx
"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function NewsletterForm() {
  return (
    <form
      className="flex gap-2"
      onSubmit={(e) => e.preventDefault()}
    >
      <Input
        type="email"
        placeholder="Your email"
        className="max-w-xs"
      />
      <Button type="submit">Subscribe</Button>
    </form>
  );
}
